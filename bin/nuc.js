#!/usr/bin/env node

const { initNuc, checkNuc, usage } = require("../src/nuc");

function main(argv) {
  const [command, ...args] = argv;

  if (!command || command === "help" || command === "--help" || command === "-h") {
    process.stdout.write(usage());
    return 0;
  }

  if (command === "init") {
    const result = initNuc(args);
    process.stdout.write(`${result.message}\n`);
    return 0;
  }

  if (command === "check") {
    const result = checkNuc(args);
    for (const line of result.messages) {
      process.stdout.write(`${line}\n`);
    }
    return result.ok ? 0 : 1;
  }

  process.stderr.write(`Unknown command: ${command}\n\n${usage()}`);
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = { main };
