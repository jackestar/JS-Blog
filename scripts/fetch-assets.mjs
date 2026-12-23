// scripts/fetch-assets.mjs
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile, copyFile, access} from 'node:fs/promises';
import {dirname, join} from 'node:path';

const out = process.argv[2] ?? 'public';
const cache = 'node_modules/.cache/assets'; // node_modules is cached by Netlify
const {B2_KEY_ID, B2_APP_KEY, B2_BUCKET} = process.env;

const manifest = JSON.parse(await readFile('assets.json', 'utf8'));
const exists = p =>
  access(p).then(
    () => true,
    () => false,
  );
const sha = buf => createHash('sha256').update(buf).digest('hex');

let auth; // authorize lazily, only if something must be downloaded
async function authorize() {
  const basic = Buffer.from(`${B2_KEY_ID}:${B2_APP_KEY}`).toString('base64');
  const res = await fetch(
    'https://api.backblazeb2.com/b2api/v3/b2_authorize_account',
    {headers: {Authorization: `Basic ${basic}`}},
  );
  if (!res.ok) throw new Error(`B2 auth failed: ${res.status}`);
  const json = await res.json();
  return {
    token: json.authorizationToken,
    base: json.apiInfo.storageApi.downloadUrl,
  };
}

for (const [name, {sha256}] of Object.entries(manifest)) {
  const cached = join(cache, sha256);
  if (!(await exists(cached))) {
    auth ??= await authorize();
    const res = await fetch(`${auth.base}/file/${B2_BUCKET}/${name}`, {
      headers: {Authorization: auth.token},
    });
    if (!res.ok) throw new Error(`${name}: ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (sha(buf) !== sha256) throw new Error(`Checksum mismatch: ${name}`);
    await mkdir(cache, {recursive: true});
    await writeFile(cached, buf);
  }
  const dest = join(out, name);
  await mkdir(dirname(dest), {recursive: true});
  await copyFile(cached, dest);
}
