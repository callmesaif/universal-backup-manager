import test from "node:test";
import assert from "node:assert/strict";
import { ConnectionService } from "./connection-service.js";

test("WordPress pairing is host-bound and one-time", () => {
  const service = new ConnectionService(300);
  const challenge = service.createChallenge({ name: "Example site", websiteUrl: "https://example.com" });

  assert.throws(() => service.completeWordPressPairing({
    code: challenge.code,
    websiteUrl: "https://attacker.example",
    pluginVersion: "0.1.0",
  }), /hostname does not match/);

  const result = service.completeWordPressPairing({
    code: challenge.code,
    websiteUrl: "https://example.com",
    pluginVersion: "0.1.0",
  });
  assert.equal(result.connection.hostname, "example.com");
  assert.equal(service.authenticateSiteToken(result.connection.id, result.siteToken), true);
  assert.equal(service.authenticateSiteToken(result.connection.id, "wrong-token"), false);
  assert.throws(() => service.completeWordPressPairing({
    code: challenge.code,
    websiteUrl: "https://example.com",
    pluginVersion: "0.1.0",
  }), /invalid or expired/);
});

test("connection list never exposes the site token digest", () => {
  const service = new ConnectionService();
  const challenge = service.createChallenge({ name: "Example site", websiteUrl: "https://example.com" });
  service.completeWordPressPairing({ code: challenge.code, websiteUrl: "https://example.com", pluginVersion: "0.1.0" });
  assert.equal(JSON.stringify(service.list()).includes("tokenDigest"), false);
});
