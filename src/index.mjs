#!/usr/bin/env node
// reading-routine — daily reading backlog triage CLI
// https://github.com/Fisher521/reading-routine
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { digest } from './digest.mjs';
import { routinePrompt } from './routine-prompt.mjs';

const HELP = `reading-routine — triage your reading backlog into a daily digest.

USAGE
  reading-routine digest [--input <file>] [--top <N>] [--format md|json]
  reading-routine routine-prompt [--top <N>]
  reading-routine help

COMMANDS
  digest           Read backlog JSON from stdin or --input, output ranked digest.
  routine-prompt   Print the Claude Code Routine prompt template (for copy-paste).
  help             Show this help.

OPTIONS
  --input <file>   Path to backlog JSON (default: stdin).
  --top <N>        How many items to surface (default: 10).
  --format md|json Output format (default: md).

BACKLOG FORMAT
  JSON array of { url, title, saved_at, tags?, snippet?, word_count? }.
  See examples/backlog.sample.json in the repo.

EXAMPLES
  # From Burn (via burn-mcp-server export)
  burn-mcp export-queue | reading-routine digest

  # From Raindrop.io
  curl -sH "Authorization: Bearer $RAINDROP_TOKEN" \\
    https://api.raindrop.io/rest/v1/raindrops/0 \\
    | jq '[.items[] | {url: .link, title, saved_at: .created, tags}]' \\
    | reading-routine digest

  # From Pocket CSV (already parsed to JSON)
  reading-routine digest --input ~/pocket-backlog.json --top 20

  # As a Claude Code Routine
  reading-routine routine-prompt  # paste into claude.ai/code/routines

LEARN MORE
  https://github.com/Fisher521/reading-routine
`;

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

function parseItems(raw) {
  let data;
  try { data = JSON.parse(raw); } catch { throw new Error('Input is not valid JSON'); }
  if (!Array.isArray(data)) throw new Error('Input must be a JSON array of backlog items');
  return data;
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') { console.log(HELP); return; }

  const { values } = parseArgs({
    args: rest,
    options: {
      input:  { type: 'string' },
      top:    { type: 'string', default: '10' },
      format: { type: 'string', default: 'md' },
    },
    allowPositionals: false,
    strict: false,
  });

  if (cmd === 'routine-prompt') {
    console.log(routinePrompt({ top: Number(values.top) }));
    return;
  }

  if (cmd === 'digest') {
    const raw = values.input ? readFileSync(values.input, 'utf8') : await readStdin();
    const items = parseItems(raw);
    const out = digest(items, { top: Number(values.top), format: values.format });
    console.log(out);
    return;
  }

  console.error(`Unknown command: ${cmd}\n`);
  console.error(HELP);
  process.exit(1);
}

main().catch((err) => {
  console.error(`reading-routine: ${err.message}`);
  process.exit(1);
});
