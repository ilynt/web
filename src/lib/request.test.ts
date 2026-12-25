import assert from "node:assert/strict";
import { test } from "node:test";
import { clean, foreignOrigin, isEmail, line, rateLimited, readJson } from "./request.ts";

const post = (body: string, headers: Record<string, string> = {}) =>
  new Request("https://ilyntlabs.com/api/contact", { method: "POST", body, headers });

test("fields are trimmed, capped and kept on one line", () => {
  assert.equal(clean("  abc  ", 2), "ab");
  assert.equal(clean(42, 10), "");
  assert.equal(line("Subject\r\nBcc: x@example.com", 100), "Subject Bcc: x@example.com");
});

test("email check refuses lists and header tricks", () => {
  assert.ok(isEmail("name@example.com"));
  for (const bad of ["name", "a@b", "a@example.com,b@example.com", "<a@example.com>", "a b@example.com"]) {
    assert.ok(!isEmail(bad), bad);
  }
});

test("only same-host origins are accepted", () => {
  const host = "ilyntlabs.com";
  assert.equal(foreignOrigin(post("{}", { host, origin: "https://ilyntlabs.com" })), false);
  assert.equal(foreignOrigin(post("{}", { host, origin: "https://example.com" })), true);
  assert.equal(foreignOrigin(post("{}", { host, origin: "null" })), true);
  assert.equal(foreignOrigin(post("{}", { host })), true);
});

test("body must be a JSON object of reasonable size", async () => {
  assert.deepEqual(await readJson(post('{"a":1}')), { a: 1 });
  assert.equal(await readJson(post("[1]")), null);
  assert.equal(await readJson(post("null")), null);
  assert.equal(await readJson(post("{oops")), null);
  assert.equal(await readJson(post(JSON.stringify({ a: "x".repeat(20_001) }))), null);
});

test("sixth request in ten minutes is limited, per form and IP", () => {
  const from = (ip: string) => post("{}", { "x-forwarded-for": ip });
  for (let i = 0; i < 5; i++) assert.equal(rateLimited(from("192.0.2.1"), "contact", 1000 + i), false);
  assert.equal(rateLimited(from("192.0.2.1"), "contact", 2000), true);
  assert.equal(rateLimited(from("192.0.2.1"), "notify", 2000), false);
  assert.equal(rateLimited(from("192.0.2.2"), "contact", 2000), false);
  assert.equal(rateLimited(from("192.0.2.1"), "contact", 2000 + 10 * 60 * 1000), false);
});
