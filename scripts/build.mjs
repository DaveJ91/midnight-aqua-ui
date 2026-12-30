import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cssSrcPath = path.join(root, 'dist', 'midnight-aqua-ui.css');
const cssMinPath = path.join(root, 'dist', 'midnight-aqua-ui.min.css');
const tokensJsonPath = path.join(root, 'tokens', 'tokens.json');

// 1. Validate W3C tokens JSON
const tokens = JSON.parse(fs.readFileSync(tokensJsonPath, 'utf8'));
if (!tokens.color?.primary?.navy || !tokens.color?.secondary?.aqua) {
  throw new Error('Missing core MidnightAquaUI palette tokens in tokens/tokens.json');
}

// 2. Minify standalone CSS cleanly
const rawCss = fs.readFileSync(cssSrcPath, 'utf8');
const minCss = rawCss
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,>+~])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

fs.writeFileSync(cssMinPath, `/* MidnightAquaUI v${tokens.version} | MIT */\n${minCss}\n`, 'utf8');

// 3. Report optimized sizes
const files = [
  'tokens/tokens.json',
  'tokens/tokens.css',
  'dist/midnight-aqua-ui.css',
  'dist/midnight-aqua-ui.min.css',
  'dist/midnight-aqua-ui.js',
  'dist/tailwind.preset.js',
  'react/index.tsx',
  'docs/index.html'
];

console.log('MidnightAquaUI build complete:\n');
for (const rel of files) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    const kb = (fs.statSync(full).size / 1024).toFixed(1);
    console.log(`  ✓ ${rel.padEnd(32)} ${kb.padStart(6)} KB`);
  } else {
    console.log(`  • ${rel.padEnd(32)} (pending)`);
  }
}
