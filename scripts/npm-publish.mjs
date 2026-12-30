#!/usr/bin/env node
/**
 * Publish the bundle to npm when its exact name@version is not there yet.
 * Selective + idempotent (npm can never publish the same name+version twice),
 * so re-runs and unchanged releases are no-ops. Auth comes from the
 * environment: GitHub Actions uses OIDC trusted publishing (no stored token,
 * provenance attestation attached); by hand it uses a local `npm login`.
 *   node scripts/npm-publish.mjs [--dry-run]
 */
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'; // .cmd shim needs shell on Windows
const shell = process.platform === 'win32';

const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const { name, version } = manifest;
const spec = `${name}@${version}`;

const view = spawnSync(npm, ['view', spec, 'version'], { encoding: 'utf8', shell });
if (view.status === 0 && String(view.stdout || '').trim()) {
  console.log(`skip: ${spec} already on npm`);
  process.exit(0);
}

if (dryRun) {
  console.log(`would publish: ${spec}`);
  process.exit(0);
}

const args = ['publish', '--access', 'public'];
// npm refuses to move `latest` backwards (rollback releases like 0.2.3 after
// 0.3.2) unless the tag is stated explicitly; --tag latest keeps the request
// valid in both directions.
args.push('--tag', 'latest');
if (process.env.GITHUB_ACTIONS) args.push('--provenance');
const pub = spawnSync(npm, args, { cwd: root, stdio: 'inherit', shell });
process.exit(pub.status ?? 1);
