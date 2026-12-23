import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { SecretVault } from "./secret-vault.js";

test("SecretVault encrypts and decrypts with authenticated context", () => {
  const vault = new SecretVault(randomBytes(32).toString("base64"));
  const envelope = vault.encrypt("sensitive-value", "connection:abc");
  assert.equal(vault.decrypt(envelope, "connection:abc"), "sensitive-value");
  assert.throws(() => vault.decrypt(envelope, "connection:other"));
});

test("SecretVault rejects invalid master key length", () => {
  assert.throws(() => new SecretVault(Buffer.from("short").toString("base64")));
});
