import test from "node:test";
import assert from "node:assert/strict";
import Notification from "./Notification.js";

test("assigns default context and createdAt when omitted", () => {
  const notification = new Notification({ recipient: "Alice", message: "Bonjour" });

  assert.equal(notification.recipient, "Alice");
  assert.equal(notification.message, "Bonjour");
  assert.equal(notification.context, "general");
  assert.ok(notification.createdAt instanceof Date);
});

test("validates required recipient and message", () => {
  const invalidNotification = new Notification({ recipient: "   ", message: "" });
  const result = invalidNotification.validate();

  assert.equal(result.valid, false);
  assert.deepEqual(result.errors, ["recipient", "message"]);
});

test("accepts a complete notification", () => {
  const notification = new Notification({
    recipient: "Bob",
    message: "Rappel de réservation",
    context: "reservation",
  });
  const result = notification.validate();

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});
