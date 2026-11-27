import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const placeholder = '__DEMO_AUTH_API_KEY__';
const apiKey = process.env.DEMO_AUTH_API_KEY;
const targetDirectory = process.argv[2];

if (!apiKey) {
  throw new Error('DEMO_AUTH_API_KEY must be set before configuring the deployment output.');
}

if (!targetDirectory) {
  throw new Error('Provide the built browser directory, for example dist/kooshi-boc-hackathon-web/browser.');
}

const indexPath = resolve(targetDirectory, 'index.html');
const index = await readFile(indexPath, 'utf8');
if (!index.includes(placeholder)) {
  throw new Error(`Deployment placeholder was not found in ${indexPath}. Build a clean artifact before configuring it.`);
}

const escapedApiKey = apiKey
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

await writeFile(indexPath, index.replaceAll(placeholder, escapedApiKey), 'utf8');
