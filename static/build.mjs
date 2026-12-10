// Builds the fully static, offline bundle: index.html + app.js + style.css with
// relative paths, no service worker and no fetch of local files, so it runs from
// file:// inside an Android WebView.
//
//   npm install esbuild react react-dom
//   node static/build.mjs
//
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, cpSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'dist');
mkdirSync(out, { recursive: true });

await build({
    entryPoints: [path.join(here, 'entry.tsx')],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2019'],
    jsx: 'automatic',
    loader: { '.tsx': 'tsx', '.ts': 'ts' },
    alias: { '@instinct/files': path.join(here, 'shim.tsx') },
    define: { 'process.env.NODE_ENV': '"production"' },
    outfile: path.join(out, 'app.js'),
});

writeFileSync(
    path.join(out, 'style.css'),
    readFileSync(path.join(here, 'base.css'), 'utf8') + '\n' + readFileSync(path.join(root, 'src', 'style.css'), 'utf8'),
);

writeFileSync(
    path.join(out, 'index.html'),
    `<!doctype html>
<html lang="ar" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#1d1509">
<title>واسلاماه</title>
<link rel="stylesheet" href="./style.css">
</head>
<body>
<div id="root"></div>
<script src="./app.js"></script>
</body>
</html>
`,
);
console.log('bundle written to', out);

copyFileSync(path.join(here, 'adhan.mp3'), path.join(out, 'adhan.mp3'));

cpSync(path.join(here, 'audio'), path.join(out, 'audio'), { recursive: true });
