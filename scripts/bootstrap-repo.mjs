// Create the hanziway-de GitHub repo (if missing) and push all project files in one commit.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const tokenLine = readFileSync('.git-credentials', 'utf8').split('\n')[0];
const token = decodeURIComponent(tokenLine.match(/https:\/\/[^:]+:([^@]+)@github\.com/)[1]);
const USER = 'lianekercheraxx44';
const REPO = 'hanziway-de';
const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' };
const API = 'https://api.github.com';

async function req(path, opts = {}) {
  const res = await fetch(`${API}${path}`, { ...opts, headers });
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

// 1. Create repo if it does not exist.
const existing = await req(`/repos/${USER}/${REPO}`);
if (existing.ok) {
  console.log('Repo already exists.');
} else {
  const created = await req('/user/repos', {
    method: 'POST',
    body: JSON.stringify({
      name: REPO,
      description: 'HanziWay auf Deutsch — Chinesisch lernen mit HSK-Materialien, auf Deutsch erklärt.',
      homepage: 'https://de.learnchinese.com.de',
      private: false,
      auto_init: true,
    }),
  });
  if (!created.ok) { console.error('Create repo failed:', created.status, JSON.stringify(created.data)); process.exit(1); }
  console.log('Repo created.');
  // Wait a moment for the initial commit to be ready.
  await new Promise((r) => setTimeout(r, 3000));
}

// 2. Gather files to upload.
const EXCLUDE = new Set(['node_modules', 'dist', '.git', '.wrangler', '.git-credentials', 'scripts']);
const files = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (EXCLUDE.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
}
walk('.');
// Include the generation scripts too, under scripts/.
for (const f of readdirSync('scripts')) if (f.endsWith('.mjs')) files.push(join('scripts', f));
console.log(`Collected ${files.length} files.`);

// 3. Get base tree (repo was auto-initialized with a README).
const ref = await req(`/repos/${USER}/${REPO}/git/ref/heads/main`);
if (!ref.ok) { console.error('Get ref failed:', JSON.stringify(ref.data)); process.exit(1); }
const commitSha = ref.data.object.sha;
const baseCommit = await req(`/repos/${USER}/${REPO}/git/commits/${commitSha}`);
const baseTree = baseCommit.data.tree.sha;

// 4. Upload blobs in batches, build tree entries.
const tree = [];
let i = 0;
for (const local of files) {
  const repoPath = relative('.', local).replace(/\\/g, '/');
  const content = readFileSync(local, 'utf8');
  const blob = await req(`/repos/${USER}/${REPO}/git/blobs`, {
    method: 'POST',
    body: JSON.stringify({ content: Buffer.from(content, 'utf8').toString('base64'), encoding: 'base64' }),
  });
  if (!blob.ok) { console.error('Blob failed for', repoPath, blob.status, JSON.stringify(blob.data)); process.exit(1); }
  tree.push({ path: repoPath, mode: '100644', type: 'blob', sha: blob.data.sha });
  if (++i % 20 === 0) console.log(`  uploaded ${i}/${files.length}`);
}

// 5. Create tree + commit + update ref.
const newTree = await req(`/repos/${USER}/${REPO}/git/trees`, {
  method: 'POST',
  body: JSON.stringify({ base_tree: baseTree, tree }),
});
if (!newTree.ok) { console.error('Tree failed:', JSON.stringify(newTree.data)); process.exit(1); }
const newCommit = await req(`/repos/${USER}/${REPO}/git/commits`, {
  method: 'POST',
  body: JSON.stringify({ message: 'Initial German HanziWay site: 112 German lessons across 4 collections', tree: newTree.data.sha, parents: [commitSha] }),
});
if (!newCommit.ok) { console.error('Commit failed:', JSON.stringify(newCommit.data)); process.exit(1); }
const updated = await req(`/repos/${USER}/${REPO}/git/refs/heads/main`, {
  method: 'PATCH',
  body: JSON.stringify({ sha: newCommit.data.sha, force: false }),
});
if (!updated.ok) { console.error('Ref update failed:', JSON.stringify(updated.data)); process.exit(1); }
console.log(`Pushed ${files.length} files. Commit: ${newCommit.data.sha}`);
console.log(`Repo: https://github.com/${USER}/${REPO}`);
