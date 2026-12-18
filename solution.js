// Reads a JSON array of records from stdin, keeps the first record for each id,
// and writes the survivors to stdout as a JSON array sorted by ascending numeric id.
const { readFileSync } = require("node:fs");

function cleanup(records) {
  // One pass: the Map keeps the first record seen for each id.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  // Compare with < and > so ordering is exact for every safe integer, negatives included.
  return [...firstById.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

const records = JSON.parse(readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(cleanup(records)));
