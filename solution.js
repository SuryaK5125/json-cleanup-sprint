// Reads a JSON array of records from stdin, keeps the first record per id,
// and writes them to stdout sorted by ascending numeric id.
const { readFileSync } = require("node:fs");

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: a Map keeps the first record seen for each id.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric comparison, so negatives and large ids sort correctly.
const result = [...firstById.values()].sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(result));
