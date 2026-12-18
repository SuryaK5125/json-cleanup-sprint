// Entry point for the grader: writes the solution's source text to /output/entry.txt.
const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const path = require("node:path");

const outPath: string = process.argv[2] ?? "/output/entry.txt";
const source: string = readFileSync(path.join(__dirname, "solution.js"), "utf8");

mkdirSync(path.dirname(outPath), { recursive: true });
writeFileSync(outPath, source);
