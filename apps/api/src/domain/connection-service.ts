import { createHash, randomBytes } from "node:crypto";

export type Connection = {
  id: string;
  name: string;
  hostname: string;
  kind: "wordpress-plugin" | "sftp";
  status: "connected" | "needs_setup";
  createdAt: string;
  pluginVersion?: string;
  tokenDigest?: string;
};

type PairingChallenge = {
  codeDigest: string;
  hostname: string;
  name: string;
  expiresAt: number;
};

const digest = (value: string) => createHash("sha256").update(value).digest("hex");

function normalizeHostname(input: string): string {
  const url = new URL(input.includes("://") ? input : `https://${input}`);
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Only HTTP(S) website URLs are supported.");
  if (url.username || url.password) throw new Error("Website URL must not contain credentials.");
  return url.hostname.toLowerCase();
}

export class ConnectionService {
  private readonly challenges = new Map<string, PairingChallenge>();
  private readonly connections = new Map<string, Connection>();

  constructor(private readonly pairingTtlSeconds = 300) {}

  createChallenge(input: { name: string; websiteUrl: string }) {
    const name = input.name.trim();
    if (name.length < 2 || name.length > 80) throw new Error("Website name must be 2–80 characters.");
    const hostname = normalizeHostname(input.websiteUrl);
    const code = randomBytes(24).toString("base64url");
    const expiresAt = Date.now() + this.pairingTtlSeconds * 1000;
    this.challenges.set(digest(code), { codeDigest: digest(code), hostname, name, expiresAt });
    return { code, hostname, expiresAt: new Date(expiresAt).toISOString() };
  }

  completeWordPressPairing(input: { code: string; websiteUrl: string; pluginVersion: string }) {
    const codeDigest = digest(input.code);
    const challenge = this.challenges.get(codeDigest);
    if (!challenge || challenge.expiresAt < Date.now()) {
      this.challenges.delete(codeDigest);
      throw new Error("Pairing code is invalid or expired.");
    }
    const hostname = normalizeHostname(input.websiteUrl);
    if (hostname !== challenge.hostname) throw new Error("Pairing hostname does not match the requested website.");
    if (input.pluginVersion.length > 40) throw new Error("Invalid plugin version.");
    this.challenges.delete(codeDigest);

    const id = randomBytes(16).toString("hex");
    const siteToken = randomBytes(32).toString("base64url");
    const connection: Connection = {
      id, name: challenge.name, hostname, kind: "wordpress-plugin",
      status: "connected", createdAt: new Date().toISOString(),
      pluginVersion: input.pluginVersion, tokenDigest: digest(siteToken),
    };
    this.connections.set(id, connection);
    return { connection: this.publicConnection(connection), siteToken };
  }

  list() {
    return [...this.connections.values()].map(connection => this.publicConnection(connection));
  }

  get(id: string) {
    const connection = this.connections.get(id);
    return connection ? this.publicConnection(connection) : undefined;
  }

  authenticateSiteToken(id: string, token: string): boolean {
    const connection = this.connections.get(id);
    if (!connection?.tokenDigest) return false;
    const supplied = Buffer.from(digest(token), "hex");
    const expected = Buffer.from(connection.tokenDigest, "hex");
    return supplied.length === expected.length && supplied.equals(expected);
  }

  private publicConnection(connection: Connection) {
    const { tokenDigest: _secret, ...safe } = connection;
    return safe;
  }
}
