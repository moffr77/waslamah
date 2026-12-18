// Builds the fully static, offline bundle: index.html + app.js + style.css with
// relative paths, no service worker and no fetch of local files, so it runs from
// file:// inside an Android WebView.
//
//   npm install esbuild react react-dom
//   node static/build.mjs
//
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, cpSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

// One place decides the version the app shows: package.json. The release notes
// and the APK's versionName follow the same number, so "حول التطبيق" cannot go
// stale behind the build again.
// One place the number lives: VERSION at the repo root. package.json and the
// APK's versionName follow it, so the screen cannot go stale behind the build.
const version = readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const [major, minor] = version.split('.');
// Latin digits, like every number in the interface: the Arabic-Indic zero is a dot
const appVersion = `${major}.${minor}`;
const out = path.join(here, 'dist');
mkdirSync(out, { recursive: true });

// Two files on purpose: the app shell, and the hadith corpus loaded on demand by
// corpus.ts. Keeping the corpus out of app.js is what keeps the first paint quick
// on a phone.
await build({
    entryPoints: {
        app: path.join(here, 'entry.tsx'),
        hadith: path.join(here, 'hadith-data.ts'),
    },
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2019'],
    jsx: 'automatic',
    loader: { '.tsx': 'tsx', '.ts': 'ts' },
    alias: { '@instinct/files': path.join(here, 'shim.tsx') },
    define: { 'process.env.NODE_ENV': '"production"', __APP_VERSION__: JSON.stringify(appVersion) },
    outdir: out,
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

// The adhan sample and the short-surah folder are not in this repository (see
// README, Audio). Copy them when they are there and say plainly what was skipped.
const adhan = path.join(here, 'adhan.mp3');
const audio = path.join(here, 'audio');
const skipped = [];
if (existsSync(adhan)) {
    copyFileSync(adhan, path.join(out, 'adhan.mp3'));
} else {
    skipped.push('static/adhan.mp3');
}
if (existsSync(audio)) {
    cpSync(audio, path.join(out, 'audio'), { recursive: true });
} else {
    skipped.push('static/audio/');
}
if (skipped.length) {
    console.log('skipped audio, not in this repository: ' + skipped.join(', '));
    console.log('the app builds and runs without it. To bundle audio, fetch it first:');
    console.log('  curl -L -o static/adhan.mp3 https://server8.mp3quran.net/adhan/1.mp3');
    console.log('  then put surahs 001 and 093-114 (mono 40 kbps) in static/audio/');
}

cpSync(path.join(here, 'fonts'), path.join(out, 'fonts'), { recursive: true });
