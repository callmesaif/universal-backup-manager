import test from "node:test";
import assert from "node:assert/strict";
import { InMemoryJobQueue } from "./job-queue.js";

test("job queue is idempotent per connection and key", () => {
  const queue = new InMemoryJobQueue();
  const first = queue.enqueue("site-1", "request-key-0001");
  const second = queue.enqueue("site-1", "request-key-0001");
  const otherSite = queue.enqueue("site-2", "request-key-0001");
  assert.equal(first.id, second.id);
  assert.notEqual(first.id, otherSite.id);
  assert.equal(queue.list().length, 2);
});
