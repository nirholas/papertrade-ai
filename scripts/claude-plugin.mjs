/**
 * The Claude Code plugin marketplace this repo publishes (`/plugin marketplace add
 * nirholas/papertrade-ai`). The plugin itself lives in its own directory with its
 * manifest, skill, slash commands and stdio MCP server; the marketplace only points
 * at it. Kept apart from build-site.mjs so a test can check the listing against the
 * files on disk.
 */
export const CLAUDE_PLUGIN_DIR = 'plugins/papertrade-ai';

export function claudeMarketplace({ name, version, homepage, short }) {
  return {
    name: 'papertrade-ai',
    owner: { name: 'nirholas', url: 'https://github.com/nirholas' },
    metadata: { description: `${name} plugins for Claude Code.`, version },
    plugins: [
      {
        name: 'papertrade-ai',
        source: `./${CLAUDE_PLUGIN_DIR}`,
        description: short,
        version,
        category: 'finance',
        keywords: ['papertrade', 'trading', 'perps', 'mcp'],
        homepage,
      },
    ],
  };
}
