import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { overrideTask } from 'hardhat/config';
import * as prettier from 'prettier';

// TypeChain lists contracts in an order that changes between builds, and
// Hardhat 3 does not run Prettier on its output. Both are fixed up here so that
// rebuilding unchanged contracts leaves the committed types unchanged.

const compare = (a: string, b: string): number => {
  const [x, y] = [a, b].map((s) => s.replace(/\s+/g, ' ').trim());
  return x! < y! ? -1 : x! > y! ? 1 : 0;
};

// Sorts each run of overloads, such as all the `getContractAt(name: 'X', ...)`.
function sortOverloads(source: string): string {
  const overloads =
    /(?:^[ \t]*(?:getContractFactory|getContractAt|deployContract)\(name: '.*\n)+/gm;

  return source.replace(overloads, (run) =>
    [...run.trimEnd().split('\n').sort(compare), ''].join('\n'),
  );
}

// Sorts the top-level index: imports first, then exports, each alphabetically.
function sortStatements(source: string): string {
  const statements = source.match(/^(?:import|export)\b[^;]*;/gm) ?? [];
  const header = source.slice(0, source.search(/^(?:import|export)\b/m));

  const isExport = (s: string) => Number(s.startsWith('export'));
  statements.sort((a, b) => isExport(a) - isExport(b) || compare(a, b));

  return `${header}${statements.join('\n')}\n`;
}

const SORTERS: Record<string, (source: string) => string> = {
  'hardhat.d.ts': sortOverloads,
  'index.ts': sortStatements,
};

async function formatTypes(typesDir: string): Promise<void> {
  const files = await readdir(typesDir, { recursive: true });

  await Promise.all(
    files
      .filter((file) => file.endsWith('.ts'))
      .map(async (file) => {
        const filepath = path.join(typesDir, file);
        const source = await readFile(filepath, 'utf8');
        const sort = SORTERS[file];

        const formatted = await prettier.format(sort ? sort(source) : source, {
          ...(await prettier.resolveConfig(filepath)),
          filepath,
        });

        if (formatted !== source) {
          await writeFile(filepath, formatted);
        }
      }),
  );
}

// Overriding `build` also covers `hardhat test` and the other tasks that
// compile first.
export const buildTasks = [
  overrideTask('build')
    .setInlineAction(async (args, hre, runSuper) => {
      const result = await runSuper(args);
      await formatTypes(
        path.resolve(
          hre.config.paths.root,
          hre.config.typechain.outDir ?? 'types',
        ),
      );
      return result;
    })
    .build(),
];
