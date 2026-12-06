import test from "node:test";
import assert from "node:assert/strict";
import { asRecord, textValue, sameIdentity, unwrapFrappePayload, formatResponseError, frappeMessageFromBody, isServerUnavailableResponse } from "../../src/core/http";

test("asRecord accepts plain objects and rejects arrays/primitives/null", () => {
  assert.deepEqual(asRecord({ a: 1 }), { a: 1 });
  assert.equal(asRecord([1, 2]), null);
  assert.equal(asRecord("x"), null);
  assert.equal(asRecord(null), null);
});

test("textValue reads a string field and defaults to empty string otherwise", () => {
  assert.equal(textValue({ name: "Item A" }, "name"), "Item A");
  assert.equal(textValue({ name: 42 }, "name"), "");
  assert.equal(textValue(null, "name"), "");
});

test("sameIdentity compares case-insensitively and ignores surrounding whitespace", () => {
  assert.equal(sameIdentity(" Admin ", "admin"), true);
  assert.equal(sameIdentity("Admin", "Administrator"), false);
});

test("unwrapFrappePayload unwraps one or two layers of Frappe's {message: ...} envelope", () => {
  assert.deepEqual(unwrapFrappePayload({ message: { session: "x" } }), { session: "x" });
  assert.deepEqual(unwrapFrappePayload({ message: { message: { session: "y" } } }), { session: "y" });
  assert.deepEqual(unwrapFrappePayload({ session: "z" }), { session: "z" });
});

test("formatResponseError prefers a server-supplied message over the raw body", () => {
  const message = formatResponseError(417, "Expectation Failed", JSON.stringify({ message: "Insufficient stock" }));
  assert.equal(message, "HTTP 417: Insufficient stock");
});

test("formatResponseError falls back to raw body text for a non-JSON response", () => {
  const message = formatResponseError(500, "Internal Server Error", "upstream timeout");
  assert.equal(message, "HTTP 500: upstream timeout");
});

test("frappeMessageFromBody reads Frappe _server_messages used by login failures", () => {
  const body = {
    exc_type: "AuthenticationError",
    _server_messages: JSON.stringify([
      JSON.stringify({ message: "Invalid credentials", raise_exception: 1 }),
    ]),
  };
  assert.equal(frappeMessageFromBody(body, "Sign in failed."), "Invalid credentials");
  assert.equal(frappeMessageFromBody({}, "Sign in failed."), "Sign in failed.");
});


test("gateway HTML becomes a short availability message", () => {
  const html = '<html><div class="cf-host-status">Host Error</div></html>'.repeat(1000);
  for (const status of [502, 503, 504, 520, 521, 522, 523, 524, 525, 526]) {
    assert.equal(isServerUnavailableResponse(status, html), true);
    const message = formatResponseError(status, "Bad Gateway", html);
    assert.match(message, /temporarily unavailable/);
    assert.ok(message.length < 120);
    assert.doesNotMatch(message, /<|cf-host/);
  }
});

test("structured ERP errors remain rejections even on a gateway status", () => {
  const body = JSON.stringify({ message: "Insufficient <b>stock</b>" });
  assert.equal(isServerUnavailableResponse(503, body), false);
  assert.equal(formatResponseError(503, "Unavailable", body), "HTTP 503: Insufficient stock");
  for (const status of [401, 403, 417, 500]) assert.equal(isServerUnavailableResponse(status, "<html>Error</html>"), false);
});

test("other HTML pages are hidden and unexpected error bodies are bounded", () => {
  assert.doesNotMatch(formatResponseError(500, "Error", '<div class="cf-error">Error</div>'), /<|cf-error/);
  assert.equal(formatResponseError(500, "Error", "null"), "HTTP 500: null");
  assert.ok(formatResponseError(500, "Error", "x".repeat(10000)).length < 620);
});
