import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM build script without type declarations
import { claudeMarketplace } from '../scripts/claude-plugin.mjs';

const root = join(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const marketplace = claudeMarketplace({
  name: 'Papertrade AI',
  version: pkg.version,
  homepage: 'https://papertrade-ai.ninabrekkerese.workers.dev/',
  short: 'Trade Papertrade BTC and ETH perps from Claude, ChatGPT, Codex, Cursor and any MCP client.',
});

// build-site.mjs regenerates .claude-plugin/marketplace.json on every `npm run site`,
// `npm run deploy` and `prepublishOnly`. It must point at the plugin as the repo lays
// it out, or each deploy ships a marketplace whose plugin has no skill and no commands.
describe('Claude Code marketplace', () => {
  for (const plugin of marketplace.plugins) {
    it(`${plugin.name}: source holds the plugin manifest, skill and commands`, () => {
      const dir = join(root, plugin.source);
      const manifest = JSON.parse(readFileSync(join(dir, '.claude-plugin/plugin.json'), 'utf8'));
      expect(manifest.name).toBe(plugin.name);
      expect(manifest.version).toBe(pkg.version);
      expect(readdirSync(join(dir, 'skills')).length).toBeGreaterThan(0);
      expect(readdirSync(join(dir, 'commands')).length).toBeGreaterThan(0);
      expect(existsSync(join(dir, '.mcp.json'))).toBe(true);
    });
  }
});
