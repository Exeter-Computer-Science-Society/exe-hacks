import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { DatabaseSync } from "node:sqlite"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

import worker from "./index.js"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")

// Just enough of the D1 API for the Worker, backed by an in-memory SQLite database.
function asD1(sqlite) {
	return {
		prepare(sql) {
			const statement = sqlite.prepare(sql)
			let binds = []
			const api = {
				bind(...args) {
					binds = args
					return api
				},
				async run() {
					statement.run(...binds)
					return { success: true }
				},
				async first() {
					return statement.get(...binds) ?? null
				},
				async all() {
					return { results: statement.all(...binds) }
				},
			}
			return api
		},
	}
}

// Every migration applied, and /admin open through loopback dev mode.
function setup() {
	const sqlite = new DatabaseSync(":memory:")
	const names = readdirSync(join(root, "migrations"))
		.filter((name) => name.endsWith(".sql"))
		.sort()
	for (const name of names) sqlite.exec(readFileSync(join(root, "migrations", name), "utf8"))
	return { sqlite, env: { DB: asD1(sqlite), LOCAL_ADMIN: "1" } }
}

function addEnquiry(sqlite, { email, interest, message, daysAgo = 0 }) {
	sqlite
		.prepare(
			`INSERT INTO sponsor_enquiries (name, email, company, interest, message, created_at)
			 VALUES (?, ?, ?, ?, ?, datetime('now', ?))`
		)
		.run("Ada Lovelace", email, "Analytical Engines", interest, message, `-${daysAgo} days`)
}

test("the removed sponsor endpoint returns 404 and stores nothing", async () => {
	const { sqlite, env } = setup()
	const response = await worker.fetch(
		new Request("http://example.test/api/sponsor", {
			method: "POST",
			headers: { origin: "http://example.test", "content-type": "application/json" },
			body: JSON.stringify({ email: "ada@example.com" }),
		}),
		env
	)
	assert.equal(response.status, 404)
	assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM sponsor_enquiries").get().n, 0)
})

test("/interested redirects to the pre-registration page", async () => {
	const { env } = setup()
	for (const path of ["/interested", "/interested/"]) {
		const response = await worker.fetch(new Request(`http://example.test${path}`), env)
		assert.equal(response.status, 308, path)
		assert.equal(response.headers.get("location"), "http://example.test/pre-register/")
	}
})

test("pre-registration is stored and included in the interest export, then a repeat is not stored twice", async () => {
	const { sqlite, env } = setup()
	env.EXPORT_TOKEN = "test-token"
	const body = {
		firstName: "Ada",
		lastName: "Lovelace",
		email: "Ada@Example.com",
		university: "University of Exeter",
		consent: true,
		hp_website: "",
	}
	const response = await worker.fetch(
		new Request("http://example.test/api/interest", {
			method: "POST",
			headers: { origin: "http://example.test", "content-type": "application/json" },
			body: JSON.stringify(body),
		}),
		env
	)
	assert.equal(response.status, 200)
	assert.deepEqual(await response.json(), { ok: true })

	const row = sqlite.prepare("SELECT first_name, last_name, email, university, consent FROM interest").get()
	assert.equal(row.first_name, "Ada")
	assert.equal(row.last_name, "Lovelace")
	assert.equal(row.email, "Ada@Example.com")
	assert.equal(row.university, "University of Exeter")
	assert.equal(row.consent, 1)

	const again = await worker.fetch(
		new Request("http://example.test/api/interest", {
			method: "POST",
			headers: { origin: "http://example.test", "content-type": "application/json" },
			body: JSON.stringify({ ...body, email: "ada@example.com", firstName: "Someone" }),
		}),
		env
	)
	assert.equal(again.status, 200)
	assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM interest").get().n, 1)
	assert.equal(sqlite.prepare("SELECT first_name FROM interest").get().first_name, "Ada")

	const denied = await worker.fetch(new Request("http://example.test/api/interest/export.csv"), env)
	assert.equal(denied.status, 401)

	const csv = await worker.fetch(
		new Request("http://example.test/api/interest/export.csv", {
			headers: { authorization: "Bearer test-token" },
		}),
		env
	)
	assert.equal(csv.status, 200)
	const text = await csv.text()
	assert.match(text, /Ada@Example.com/)
	assert.match(text, /University of Exeter/)
	assert.match(text, /Lovelace/)

	const adminCsv = await worker.fetch(new Request("http://127.0.0.1/api/admin/tables/interest.csv"), env)
	assert.equal(adminCsv.status, 200)
	assert.match(await adminCsv.text(), /Ada@Example.com/)

	sqlite.prepare("DELETE FROM interest WHERE email = ?").run("Ada@Example.com")
	assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM interest").get().n, 0)
})

test("pre-registration rejects incomplete submissions and the honeypot stores nothing", async () => {
	const { sqlite, env } = setup()
	const post = (payload, headers = {}) =>
		worker.fetch(
			new Request("http://example.test/api/interest", {
				method: "POST",
				headers: { origin: "http://example.test", "content-type": "application/json", ...headers },
				body: JSON.stringify(payload),
			}),
			env
		)

	const valid = {
		firstName: "Grace",
		lastName: "Hopper",
		email: "grace@example.com",
		university: "",
		consent: true,
	}
	assert.equal((await post(valid, { origin: "https://evil.example" })).status, 403)
	assert.equal((await post({ ...valid, firstName: "" })).status, 400)
	assert.equal((await post({ ...valid, email: "not-an-email" })).status, 400)
	assert.equal((await post({ ...valid, consent: false })).status, 400)
	assert.equal((await post({ ...valid, hp_website: "https://spam.example" })).status, 200)
	assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM interest").get().n, 0)

	const optional = await post({ ...valid, lastName: "", university: "" })
	assert.equal(optional.status, 200)
	const row = sqlite.prepare("SELECT last_name, university, consent FROM interest").get()
	assert.equal(row.last_name, null)
	assert.equal(row.university, null)
	assert.equal(row.consent, 1)
	sqlite.prepare("DELETE FROM interest").run()
})

test("admin lists earlier sponsor enquiries newest first and can filter by interest", async () => {
	const { sqlite, env } = setup()
	addEnquiry(sqlite, { email: "old@example.com", interest: "booth", message: "Older note", daysAgo: 2 })
	addEnquiry(sqlite, { email: "new@example.com", interest: "workshop", message: "Newer note" })

	const response = await worker.fetch(new Request("http://127.0.0.1/api/admin/tables/sponsor_enquiries?q=note"), env)
	assert.equal(response.status, 200)
	const body = await response.json()
	assert.equal(body.ok, true)
	assert.equal(body.count, 2)
	assert.deepEqual(
		body.rows.map((row) => row.email),
		["new@example.com", "old@example.com"]
	)
	assert.ok(body.columns.includes("company"))
	assert.ok(body.options.interests.some((item) => item.value === "workshop"))

	const filtered = await worker.fetch(
		new Request("http://127.0.0.1/api/admin/tables/sponsor_enquiries?interest=booth"),
		env
	)
	const filteredBody = await filtered.json()
	assert.equal(filteredBody.count, 1)
	assert.equal(filteredBody.rows[0].email, "old@example.com")
	assert.equal(filteredBody.filters.interest, "booth")
})

test("admin stays behind Cloudflare Access unless loopback dev mode is on", async () => {
	const { env } = setup()
	const locked = { ...env, LOCAL_ADMIN: "" }
	const denied = await worker.fetch(new Request("http://127.0.0.1/api/admin/tables/sponsor_enquiries"), locked)
	assert.equal(denied.status, 401)

	const ray = await worker.fetch(
		new Request("http://127.0.0.1/api/admin/tables/sponsor_enquiries", { headers: { "cf-ray": "abc" } }),
		env
	)
	assert.equal(ray.status, 401)

	const publicHost = await worker.fetch(new Request("https://exehacks.excs.uk/api/admin/tables/sponsor_enquiries"), env)
	assert.equal(publicHost.status, 401)
})
