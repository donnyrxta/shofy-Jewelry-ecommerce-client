#!/usr/bin/env node
// Print independently usable prompts. No network, dependencies, writes or image generation.
import { readFileSync } from 'node:fs';
const catalog = JSON.parse(readFileSync(new URL('../docs/imagery-prompt-catalog.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);
const help = () => {
  console.log('Usage: node scripts/imagery-prompts.mjs [--map <slug>] [--shot <hero|top|detail|scale|lifestyle|social>] [--format markdown|json] [--list]');
};
if (args.includes('--help')) { help(); process.exit(0); }
if (args.includes('--list')) {
  console.log(catalog.maps.map(m => m.id + '\t' + m.bulletin + '\t' + m.title).join('\n'));
  process.exit(0);
}
const opts = {};
for (let i = 0; i < args.length; i += 2) {
  if (!['--map','--shot','--format'].includes(args[i]) || !args[i+1] || args[i+1].startsWith('--') || args[i] in opts) {
    help(); process.exit(1);
  }
  opts[args[i]] = args[i+1];
}
const maps = catalog.maps.filter(m => !opts['--map'] || m.id === opts['--map']);
const shots = catalog.shots.filter(s => !opts['--shot'] || s.id === opts['--shot']);
const format = opts['--format'] || 'markdown';
if (!maps.length || !shots.length || !['markdown','json'].includes(format)) { help(); process.exit(1); }
const prompts = maps.flatMap(m => shots.map(s => {
  const candidates = m.inventoryCandidates.map(c =>
    c.filename + ' (' + c.sourceGroup + '; SHA-256 ' + c.sha256 + ')').join('; ');
  const dest = 'public/products/renders/' + m.id + '/' + s.file;
  return {
    product: m.id, title: m.title, bulletin: m.bulletin, shot: s.id, proposedDestination: dest, reviewStatus: m.reviewStatus,
    prompt: [
      'PRODUCT IDENTITY: ' + m.title + ' | Bulletin ' + m.bulletin + ' | ' + m.id + '.',
      'INPUTS REQUIRED (not attached by this script): approved source identity and crop manifest; approved georeferenced texture; registered licensed DEM; locked production mesh; physically accurate rendered product layer and alpha mask at this shot viewpoint; confirmed product physical specification; rights and attribution record. Optional environment mood reference only.',
      'INVENTORY CANDIDATES (NOT APPROVAL): ' + candidates + '.',
      'IDENTITY REVIEW: ' + m.identityCheck + ' Review status: ' + m.reviewStatus + '. Stop if unresolved.',
      'MAP-SPECIFIC FEATURE: ' + m.surfaceFocus,
      'FIDELITY LOCK: ' + catalog.commonPrompt,
      'SHOT: ' + s.name + '. ' + s.brief,
      'OUTPUT: ' + s.ratio + '; suggested web destination ' + dest + '. Deliver a clean sRGB image without text, plus a retained master, product mask, render metadata and signed approval record; no public release until cleared.'
    ].join('\n\n')
  };
}));
if (format === 'json') console.log(JSON.stringify(prompts, null, 2));
else console.log(prompts.map(p => '## ' + p.title + ' (' + p.bulletin + ') — ' + p.shot + '\n\n' + p.prompt).join('\n\n---\n\n'));
