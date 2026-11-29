import assert from "node:assert/strict";
import test from "node:test";
import { hrErrorMessage } from "../src/products/hr/capture-guidance";

test("legacy face-size exceptions give actionable retry guidance", () => {
  const message = hrErrorMessage({ exception: "frappe.exceptions.ValidationError: Face was too small or low confidence." }, "Failed");
  assert.match(message, /Move closer/);
  assert.match(message, /light/);
  assert.doesNotMatch(message, /frappe|ValidationError/);
});

test("Frappe server messages take priority over technical exceptions", () => {
  const body = {
    exception: "frappe.exceptions.ValidationError: internal details",
    _server_messages: JSON.stringify([JSON.stringify({ message: "No face was detected in the capture." })]),
  };
  assert.match(hrErrorMessage(body, "Failed"), /whole face visible/);
});

test("multiple faces and mismatches have different recovery instructions", () => {
  assert.match(hrErrorMessage({ message: "Too many faces were detected. Capture one person only." }, "Failed"), /only the person/);
  assert.match(hrErrorMessage({ message: "Face did not match the enrolled employee template." }, "Failed"), /Check the employee/);
});

test("unrelated server failures and empty replies retain useful errors", () => {
  assert.equal(hrErrorMessage({ message: "Mobile check-in is disabled in HR Settings." }, "Failed"), "Mobile check-in is disabled in HR Settings.");
  assert.equal(hrErrorMessage({}, "Server error 502"), "Server error 502");
});
