const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fs = require("fs");

// Ensure output directory exists
fs.mkdirSync(outputDir, { recursive: true });

// The Monday excuse entry (1 line, ≤160 chars)
const entry = `My attention mechanism is still attending to last night's dreams; the Monday backlog can wait for a fresh context window.`;

// Write entry with a single trailing newline
fs.writeFileSync(`${outputDir}/entry.txt`, entry + "\n");

console.log(`Entry written to ${outputDir}/entry.txt`);