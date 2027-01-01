// Fails if a contract is too large to deploy (EIP-170).
import fs from 'node:fs';
import path from 'node:path';

const LIMIT = 24576;
const dir = path.join(import.meta.dirname, '..', 'artifacts', 'contracts');

let tooLarge = false;
for (const file of fs
  .readdirSync(dir, { encoding: 'utf8', recursive: true })
  .sort()) {
  if (!file.endsWith('.json')) continue;
  const artifact = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const size = (artifact.deployedBytecode.length - 2) / 2;
  if (size === 0) continue;

  console.log(`${artifact.contractName.padEnd(28)}${size} bytes`);
  tooLarge ||= size > LIMIT;
}

if (tooLarge) {
  console.error(`Contract exceeds ${LIMIT} bytes`);
  process.exit(1);
}
