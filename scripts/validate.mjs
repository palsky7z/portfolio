/**
 * Automated Quality Control & Consistency Validator (V3.1.0)
 * Checks:
 *  1. Production build execution & artifact verification
 *  2. Prettier formatting checks
 *  3. HTMLHint validation & duplicate ID detection
 *  4. JSON structure & planned-project isolation checks
 *  5. Indonesian/English translation key parity & DOM i18n coverage
 *  6. Local asset existence across HTML & /data/*.json
 *  7. Internal anchor (#id) resolution & credibility claim guard
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const IS_WIN = process.platform === 'win32';
const NPM_CMD = IS_WIN ? 'npm.cmd' : 'npm';
const NPX_CMD = IS_WIN ? 'npx.cmd' : 'npx';

function runCommand(cmd, args, label) {
  console.log(`\n[validate] Running: ${label} (${cmd} ${args.join(' ')})`);
  const res = spawnSync(cmd, args, {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    shell: IS_WIN,
  });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
  console.log(`[validate] PASS: ${label}`);
}

function walkFiles(dirRel, extFilter = null) {
  const dirAbs = path.join(ROOT_DIR, dirRel);
  if (!fs.existsSync(dirAbs)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
    const relPath = path.posix.join(dirRel.replaceAll('\\', '/'), entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(relPath, extFilter));
    } else if (!extFilter || extFilter(entry.name)) {
      results.push(relPath);
    }
  }
  return results;
}

function readJson(relPath) {
  const absPath = path.join(ROOT_DIR, relPath);
  return JSON.parse(fs.readFileSync(absPath, 'utf8'));
}

function checkJsonFiles() {
  console.log('\n[validate] Checking JSON syntax, structures, and project separation...');
  const jsonFiles = [
    ...walkFiles('data', name => name.endsWith('.json')),
    ...walkFiles('locales', name => name.endsWith('.json')),
    'package.json',
    'vercel.json',
    '.prettierrc.json',
  ];

  const parsed = {};
  for (const file of jsonFiles) {
    try {
      parsed[file] = readJson(file);
    } catch (err) {
      throw new Error(`Invalid JSON in ${file}: ${err.message}`);
    }
  }

  // Validate project separation (published vs planned)
  const projectsPayload = parsed['data/projects.json'];
  if (!Array.isArray(projectsPayload?.projects) || !Array.isArray(projectsPayload?.categories)) {
    throw new Error('data/projects.json must define categories[] and projects[]');
  }
  const plannedInPublished = projectsPayload.projects.filter(p => p.status !== 'completed');
  if (plannedInPublished.length > 0) {
    throw new Error(
      `data/projects.json contains non-completed entries: ${plannedInPublished.map(p => p.id).join(', ')}`
    );
  }

  const plannedPayload = parsed['data/planned-projects.json'];
  if (!Array.isArray(plannedPayload?.projects) || plannedPayload.projects.length === 0) {
    throw new Error('data/planned-projects.json must preserve planned roadmap projects[]');
  }

  // Verify .vercelignore excludes data/planned-projects.json
  const vercelIgnore = fs.readFileSync(path.join(ROOT_DIR, '.vercelignore'), 'utf8');
  if (!vercelIgnore.includes('data/planned-projects.json')) {
    throw new Error(
      '.vercelignore must exclude data/planned-projects.json from production deploys'
    );
  }

  // Validate core schema assumptions on experience, skills, education, insights
  const expList = parsed['data/experience.json'];
  if (!Array.isArray(expList) || expList.length === 0) {
    throw new Error('data/experience.json must be a non-empty array');
  }
  for (const exp of expList) {
    if (!exp.id || !exp.organization?.id || !exp.role?.id || !exp.responsibilities?.id) {
      throw new Error(`Incomplete experience entry: ${JSON.stringify(exp.id)}`);
    }
  }

  // Ensure Agro Muko missing dates remain empty until confirmed
  const agro = expList.find(e => e.id === 'agro-muko');
  if (!agro || agro.startDate !== null || agro.endDate !== null || agro.period?.id !== '') {
    throw new Error('PT Agro Muko startDate/endDate/period must stay uninvented (null / empty)');
  }

  // Ensure MKRI has the 6 confirmed activities
  const mkri = expList.find(e => e.id === 'mkri-bmn');
  if (!mkri || !Array.isArray(mkri.responsibilities?.id) || mkri.responsibilities.id.length !== 6) {
    throw new Error('MKRI experience entry must contain the 6 confirmed activities');
  }

  console.log(
    `[validate] PASS: Validated ${jsonFiles.length} JSON files & planned/published split.`
  );
  return parsed;
}

function checkI18nParity(html, idLocale, enLocale) {
  console.log('\n[validate] Checking Indonesian/English translation parity and HTML i18n keys...');
  const idKeys = new Set(Object.keys(idLocale?.strings || {}));
  const enKeys = new Set(Object.keys(enLocale?.strings || {}));

  const missingInEn = [...idKeys].filter(k => !enKeys.has(k));
  const missingInId = [...enKeys].filter(k => !idKeys.has(k));

  if (missingInEn.length > 0 || missingInId.length > 0) {
    throw new Error(
      `Locale key mismatch — missing in EN: [${missingInEn.join(', ')}]; missing in ID: [${missingInId.join(', ')}]`
    );
  }

  const domKeys = new Set();
  for (const match of html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)) {
    domKeys.add(match[1]);
  }

  const missingDomKeys = [...domKeys].filter(k => !idKeys.has(k) || !enKeys.has(k));
  if (missingDomKeys.length > 0) {
    throw new Error(`Missing locale entries for DOM data-i18n keys: ${missingDomKeys.join(', ')}`);
  }

  if (!Array.isArray(idLocale.typewriterPhrases) || !Array.isArray(enLocale.typewriterPhrases)) {
    throw new Error('Both locales must define typewriterPhrases[]');
  }

  console.log(
    `[validate] PASS: ${idKeys.size} ID keys === ${enKeys.size} EN keys; ${domKeys.size} DOM keys covered.`
  );
}

function checkHtmlIdsAndAnchors(html) {
  console.log('\n[validate] Checking HTML duplicate IDs and internal #anchors...');
  const ids = [];
  const duplicates = [];
  const idSet = new Set();

  for (const match of html.matchAll(/\sid="([^"]+)"/g)) {
    const id = match[1];
    ids.push(id);
    if (idSet.has(id)) {
      duplicates.push(id);
    }
    idSet.add(id);
  }

  if (duplicates.length > 0) {
    throw new Error(`Duplicate HTML id attributes detected: ${duplicates.join(', ')}`);
  }

  const brokenAnchors = [];
  for (const match of html.matchAll(/(?:href|data-target)="#([^"]*)"/g)) {
    const target = match[1];
    if (!target) continue;
    if (!idSet.has(target)) {
      brokenAnchors.push(`#${target}`);
    }
  }

  if (brokenAnchors.length > 0) {
    throw new Error(
      `Broken internal anchor links in index.html: ${[...new Set(brokenAnchors)].join(', ')}`
    );
  }

  console.log(`[validate] PASS: ${idSet.size} unique IDs; 0 broken internal anchors.`);
}

function checkLocalAssets(html, parsedJson) {
  console.log('\n[validate] Checking local asset existence...');
  const assetRefs = new Set();

  // Check asset/ references across index.html, published data/*.json, and js/*.js
  for (const match of html.matchAll(/(?:src|href|content)="([^"]*asset\/[^"#?]+)/g)) {
    let ref = match[1];
    if (ref.startsWith('https://ofaldigital.tech/')) {
      ref = ref.replace('https://ofaldigital.tech/', '');
    }
    if (ref.startsWith('asset/')) {
      assetRefs.add(ref);
    }
  }

  // Also check CSS & JS files referenced in index.html
  for (const match of html.matchAll(/(?:href|src)="((?:css|js)\/[^"#?]+)"/g)) {
    assetRefs.add(match[1]);
  }

  // Scan published data/*.json (exclude data/planned-projects.json)
  for (const [file, payload] of Object.entries(parsedJson)) {
    if (!file.startsWith('data/') || file === 'data/planned-projects.json') continue;
    const raw = JSON.stringify(payload);
    for (const match of raw.matchAll(/"((?:\.\/)?asset\/[^"]+)"/g)) {
      assetRefs.add(match[1].replace(/^\.\//, ''));
    }
  }

  // Scan js/*.js for asset references
  for (const jsFile of walkFiles('js', name => name.endsWith('.js'))) {
    if (jsFile === 'js/lucide-icons.js') continue;
    const jsText = fs.readFileSync(path.join(ROOT_DIR, jsFile), 'utf8');
    for (const match of jsText.matchAll(/['"`]((?:\.\/)?asset\/[^'"`$]+)['"`]/g)) {
      assetRefs.add(match[1].replace(/^\.\//, ''));
    }
  }

  const missingAssets = [];
  for (const ref of assetRefs) {
    const absPath = path.join(ROOT_DIR, ref);
    if (!fs.existsSync(absPath)) {
      missingAssets.push(ref);
    }
  }

  if (missingAssets.length > 0) {
    throw new Error(`Missing local assets referenced in project: ${missingAssets.join(', ')}`);
  }

  console.log(`[validate] PASS: All ${assetRefs.size} referenced local assets and bundles exist.`);
}

function checkProductionArtifactsAndClaims() {
  console.log('\n[validate] Verifying production build artifacts and credibility claim rules...');
  const requiredArtifacts = [
    'css/tailwind.css',
    'css/app.min.css',
    'js/lucide-icons.js',
    'data/cv-focus.json',
    'data/projects.json',
    'locales/id.json',
    'locales/en.json',
  ];
  for (const file of requiredArtifacts) {
    const abs = path.join(ROOT_DIR, file);
    if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
      throw new Error(`Missing or empty production build artifact: ${file}`);
    }
  }

  // Ensure unsupported/retracted claims do not re-enter public source files
  const publicFiles = [
    'index.html',
    ...walkFiles('js', name => name.endsWith('.js') && name !== 'lucide-icons.js'),
    ...walkFiles('locales', name => name.endsWith('.json')),
    ...walkFiles('data', name => name.endsWith('.json') && name !== 'planned-projects.json'),
  ];

  const forbiddenPatterns = [
    { name: 'mutasi/mutation claim', regex: /\b(?:mutasi|mutation)\b/i },
    { name: 'unverified 30% efficiency claim', regex: /30%/ },
    { name: 'overstated 200+ wording', regex: /200\+/ },
    { name: 'overstated 300+ wording', regex: /300\+/ },
    { name: 'overstated Bebas Risiko claim', regex: /Bebas Risiko/i },
    { name: 'fake uptime Sistem 100% Beroperasi', regex: /Sistem 100% Beroperasi/i },
    { name: 'unplanned project file fetch in runtime', regex: /planned-projects\.json/ },
  ];

  const violations = [];
  for (const relPath of publicFiles) {
    const content = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
    for (const rule of forbiddenPatterns) {
      if (rule.regex.test(content)) {
        violations.push(`${relPath} matched ${rule.name}`);
      }
    }
  }

  if (violations.length > 0) {
    throw new Error(`Credibility / isolation guard failed:\n - ${violations.join('\n - ')}`);
  }

  console.log('[validate] PASS: Production artifacts verified & zero forbidden claims found.');
}

function main() {
  const skipBuild = process.argv.includes('--skip-build');

  if (!skipBuild) {
    runCommand(NPM_CMD, ['run', 'build'], 'Production Build & Content Sync');
  }

  runCommand(NPX_CMD, ['prettier', '--check', '.'], 'Prettier Formatting Check');
  runCommand(NPX_CMD, ['htmlhint', 'index.html'], 'HTMLHint Validation');

  const parsedJson = checkJsonFiles();
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

  checkI18nParity(html, parsedJson['locales/id.json'], parsedJson['locales/en.json']);
  checkHtmlIdsAndAnchors(html);
  checkLocalAssets(html, parsedJson);
  checkProductionArtifactsAndClaims();

  console.log('\n[validate] ALL VALIDATION CHECKS PASSED SUCCESSFULLY.');
}

try {
  main();
} catch (err) {
  console.error(`\n[validate] ERROR: ${err.message}`);
  process.exit(1);
}
