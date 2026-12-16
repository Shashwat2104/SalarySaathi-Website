import assert from "node:assert/strict";
import { test } from "node:test";
import { contactEmail, isTopic, limits, validateContact } from "../../src/lib/contact.ts";

const valid = { name: "Asha Devi", email: "asha@example.com", phone: "", topic: "support", message: "Hello" };

function validate(change: Partial<typeof valid> = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({ ...valid, ...change })) form.set(key, value);
  return validateContact(form);
}

test("accepts a valid message and trims it", () => {
  const { contact, errors } = validate({ name: "  Asha Devi ", message: " one\r\ntwo " });
  assert.deepEqual(errors, {});
  assert.deepEqual(contact, { ...valid, message: "one\ntwo" });
});

test("an empty form has an error for each required field", () => {
  const { contact, errors } = validateContact(new FormData());
  assert.equal(contact, null);
  assert.deepEqual(Object.keys(errors), ["name", "email", "topic", "message"]);
});

test("ignores a file sent in place of text", () => {
  const form = new FormData();
  form.set("name", new Blob(["x"]), "x.txt");
  assert.ok(validateContact(form).errors.name);
});

test("rejects bad email addresses and header injection", () => {
  for (const email of ["asha", "asha@example", "a b@example.com", "a@b.com,c@d.com", "a@b.com\r\nBcc: c@d.com", `${"a".repeat(limits.email)}@b.com`]) {
    assert.ok(validate({ email }).errors.email, email);
  }
  assert.ok(validate({ name: "Asha\nBcc: c@d.com" }).errors.name);
});

test("writes Indian phone numbers in one form", () => {
  for (const phone of ["9876543210", "98765 43210", "+91 98765-43210", "09876543210"]) {
    assert.equal(validate({ phone }).contact?.phone, "+919876543210", phone);
  }
  for (const phone of ["12345", "+1 555 010 9999 1", "phone"]) assert.ok(validate({ phone }).errors.phone, phone);
});

test("applies the length limits", () => {
  assert.deepEqual(validate({ name: "a".repeat(limits.name), message: "a".repeat(limits.message) }).errors, {});
  assert.ok(validate({ name: "a".repeat(limits.name + 1) }).errors.name);
  assert.ok(validate({ message: "a".repeat(limits.message + 1) }).errors.message);
});

test("accepts known topics only", () => {
  assert.ok(isTopic("access"));
  assert.ok(!isTopic("toString"));
  assert.ok(!isTopic(null));
  assert.ok(validate({ topic: "toString" }).errors.topic);
});

test("the email contains every detail", () => {
  const { contact } = validate({ phone: "9876543210" });
  assert.ok(contact);
  const { subject, text } = contactEmail(contact);
  assert.ok(!subject.includes("\n"));
  for (const part of ["Asha Devi", "asha@example.com", "+919876543210", "Hello"]) assert.ok(text.includes(part), part);
});
