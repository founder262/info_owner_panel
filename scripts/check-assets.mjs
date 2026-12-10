import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const mappingFile = path.join(projectRoot, 'src', 'images.ts');
const source = fs.readFileSync(mappingFile, 'utf8');
const paths = [...source.matchAll(/src:\s*'([^']+)'/g)].map((match) => match[1]);

let failed = false;
for (const assetPath of paths) {
  const diskPath = path.join(projectRoot, 'public', assetPath.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    failed = true;
    console.error(`[MISSING] ${assetPath}`);
  } else {
    console.log(`[OK] ${assetPath}`);
  }
}

if (failed) {
  console.error('\nSome REZ1 image assets are missing from public/.');
  process.exit(1);
}

console.log(`\nAll ${paths.length} mapped image assets exist locally.`);
