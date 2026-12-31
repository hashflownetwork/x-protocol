// Fails if the compiled bytecode of any published contract changes. The
// deployed contracts are immutable, so the source we ship must keep producing
// the same code. Metadata hashes are ignored.
//
// Run after `hardhat build`. `--update` rewrites the expected hashes, which
// is only correct when adding or removing a contract.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const artifactsDir = path.join(root, 'artifacts', 'contracts');
const expectedPath = path.join(import.meta.dirname, 'bytecode-hashes.json');

// The CBOR metadata solc appends to bytecode: an IPFS hash and the solc
// version. It also appears mid-bytecode where one contract embeds another.
const METADATA = /a264697066735822[0-9a-f]{68}64736f6c6343[0-9a-f]{6}0033/g;

type Hashes = Record<string, { creationCode: string; runtimeCode: string }>;

function hash(bytecode: string): string {
  return createHash('sha256')
    .update(bytecode.replace(METADATA, ''))
    .digest('hex');
}

const actual: Hashes = {};
for (const file of fs
  .readdirSync(artifactsDir, { encoding: 'utf8', recursive: true })
  .sort()) {
  const name = file.split(path.sep).join('/');
  if (!name.endsWith('.json') || name.endsWith('.dbg.json')) continue;
  if (name.startsWith('testing/')) continue;

  const artifact = JSON.parse(
    fs.readFileSync(path.join(artifactsDir, file), 'utf8'),
  );
  // Interfaces and abstract contracts have no bytecode.
  if (artifact.bytecode === '0x') continue;

  actual[`${artifact.sourceName}:${artifact.contractName}`] = {
    // Constructor and runtime code, as sent in the deployment transaction.
    creationCode: hash(artifact.bytecode),
    // Runtime code only, as stored on chain.
    runtimeCode: hash(artifact.deployedBytecode),
  };
}

if (process.argv.includes('--update')) {
  fs.writeFileSync(expectedPath, `${JSON.stringify(actual, null, 2)}\n`);
  console.log(`Wrote ${Object.keys(actual).length} hashes`);
} else {
  const expected = JSON.parse(fs.readFileSync(expectedPath, 'utf8')) as Hashes;
  const names = new Set([...Object.keys(expected), ...Object.keys(actual)]);
  const changed = [...names].filter(
    (name) => JSON.stringify(expected[name]) !== JSON.stringify(actual[name]),
  );
  if (changed.length) {
    console.error(`Bytecode changed:\n  ${changed.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`Bytecode unchanged for ${names.size} contracts`);
}
