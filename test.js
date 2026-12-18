// Tests for solution.js: node test.js
const { execFileSync } = require("node:child_process");
const assert = require("node:assert/strict");
const path = require("node:path");

const run = (input) =>
  JSON.parse(execFileSync(process.execPath, [path.join(__dirname, "solution.js")], { input: JSON.stringify(input), maxBuffer: 1 << 28 }).toString());

const M = Number.MAX_SAFE_INTEGER;
const cases = [
  [[], []],
  [[{ id: 1, a: 1 }], [{ id: 1, a: 1 }]],
  [
    [{ id: 2, v: "first" }, { id: 1, x: null }, { id: 2, v: "second", extra: true }],
    [{ id: 1, x: null }, { id: 2, v: "first" }],
  ],
  [
    [{ id: 10 }, { id: -3 }, { id: 2 }, { id: -20 }, { id: 0 }],
    [{ id: -20 }, { id: -3 }, { id: 0 }, { id: 2 }, { id: 10 }],
  ],
  [
    [{ id: M, n: { deep: [1, 2] } }, { id: -M }, { id: M - 1 }, { id: M, n: "dup" }],
    [{ id: -M }, { id: M - 1 }, { id: M, n: { deep: [1, 2] } }],
  ],
];
for (const [input, expected] of cases) assert.deepEqual(run(input), expected);

// Large input: 200k records with many duplicates, checked against a reference.
const big = Array.from({ length: 200000 }, (_, i) => ({ id: ((i * 7919) % 50000) - 25000, i }));
const seen = new Set();
const expected = big.filter((r) => !seen.has(r.id) && seen.add(r.id)).sort((a, b) => a.id - b.id);
const t = Date.now();
assert.deepEqual(run(big), expected);
console.log(`all tests passed (200k records in ${Date.now() - t} ms)`);
