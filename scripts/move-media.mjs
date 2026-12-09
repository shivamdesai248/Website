#!/usr/bin/env node
/**
 * Moves each write-up's media (images, PDFs, videos…) into a `media/` folder next to
 * its index.md, and rewrites every relative path that points at a moved file
 * (Markdown, frontmatter, and imports such as src/data/resume.ts).
 *
 *   node scripts/move-media.mjs          # show what would change
 *   node scripts/move-media.mjs --apply  # do it
 *
 * A "write-up" is any folder under src/content/ that has an index.md or index.mdx.
 * Safe to run again: files already in media/ are left alone.
 */
import fs from 'node:fs';
import path from 'node:path';

const apply = process.argv.includes('--apply');
const root = process.cwd();
const contentDir = path.join(root, 'src', 'content');
if (!fs.existsSync(contentDir)) {
  console.error('Run this from the website folder (where package.json is).');
  process.exit(1);
}

const isWriteup = (dir) => ['index.md', 'index.mdx'].some((f) => fs.existsSync(path.join(dir, f)));
const isText = (f) => /\.(md|mdx|ts|tsx|js|mjs|astro|json)$/i.test(f);

/** All folders under src/content (not media/ folders). */
function walkDirs(dir, out = []) {
  out.push(dir);
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && e.name !== 'media' && !e.name.startsWith('.')) walkDirs(path.join(dir, e.name), out);
  }
  return out;
}

// 1. Work out the moves.
const moves = new Map(); // old absolute path -> new absolute path
for (const dir of walkDirs(contentDir)) {
  if (!isWriteup(dir)) continue;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isFile()) continue;
    if (isText(e.name) || e.name.startsWith('.') || e.name === 'desktop.ini') continue;
    moves.set(path.join(dir, e.name), path.join(dir, 'media', e.name));
  }
}

// 2. Find text files that may point at them.
function walkFiles(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.astro', '.git'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, out);
    else if (e.isFile() && isText(e.name)) out.push(p);
  }
  return out;
}
const textFiles = [...walkFiles(path.join(root, 'src')), ...fs.readdirSync(root, { withFileTypes: true }).filter((e) => e.isFile() && isText(e.name)).map((e) => path.join(root, e.name))];

const toPosix = (p) => p.split(path.sep).join('/');
const rel = (fromDir, to) => {
  let r = toPosix(path.relative(fromDir, to));
  if (!r.startsWith('.')) r = './' + r;
  return r;
};

/**
 * The path each reference points at, once the moves are done. A file in this
 * folder moves into media/, so a reference written from it must be resolved
 * from its new place.
 */
const edits = [];
for (const file of textFiles) {
  const src = fs.readFileSync(file, 'utf8');
  const fromDir = path.dirname(file);
  const newFromDir = path.dirname(moves.get(file) ?? file);
  let changed = 0;
  const out = src.replace(/(\.{1,2}\/[^\s'"()[\]<>{}`]+)/g, (m) => {
    // Markdown can URL-encode spaces; try both forms.
    let decoded = m;
    try {
      decoded = decodeURI(m);
    } catch {}
    const candidates = [m, decoded];
    for (const c of candidates) {
      const target = path.resolve(fromDir, c);
      if (moves.has(target)) {
        changed++;
        return rel(newFromDir, moves.get(target));
      }
    }
    return m;
  });
  if (changed) edits.push({ file, out, changed });
}

// 3. Report / apply.
const short = (p) => toPosix(path.relative(root, p));
console.log(`${moves.size} media files to move into media/ folders`);
const byDir = {};
for (const [from] of moves) (byDir[short(path.dirname(from))] ??= []).push(path.basename(from));
for (const [d, fs_] of Object.entries(byDir)) console.log(`  ${d}/ → ${d}/media/  (${fs_.length} files)`);
console.log(`${edits.length} files with paths to update:`);
for (const e of edits) console.log(`  ${short(e.file)}  (${e.changed} paths)`);

if (!apply) {
  console.log('\nNothing changed yet. Run again with --apply to do it.');
  process.exit(0);
}
for (const [from, to] of moves) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (fs.existsSync(to)) {
    console.warn(`  skipped (already in media/): ${short(to)}`);
    continue;
  }
  fs.renameSync(from, to);
}
for (const e of edits) fs.writeFileSync(e.file, e.out);
console.log('\nDone. Restart the dev server with: npm run dev:fresh');
