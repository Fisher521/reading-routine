# reading-routine — Claude Code skill

Wraps the `reading-routine` CLI for in-session use. Ranks a reading backlog and generates a triage digest.

## When to use

Trigger when the user says:
- `/reading-routine`
- "triage my reading list"
- "daily reading digest"
- "what should I read today"
- "rank my backlog"

## What it does

1. Asks where the backlog lives (Burn / Raindrop / Readwise / Pocket CSV / JSON file)
2. Pipes the source into `npx reading-routine digest --top 10`
3. Returns the markdown digest

## Usage

```bash
# User has JSON ready
npx reading-routine digest --input ~/backlog.json --top 10

# User has Burn MCP linked — export then triage
burn-mcp export-queue --status unread | npx reading-routine digest

# User wants the Routine prompt (to paste into claude.ai/code/routines)
npx reading-routine routine-prompt --top 10 | pbcopy
```

## Installation (one-time)

```bash
npm install -g reading-routine
```

Or invoke via `npx reading-routine` each time (no install).

## Backlog format

JSON array of `{ url, title, saved_at, tags?, snippet?, word_count? }`.

Only `url` and `title` are required; the rest improve ranking.

## Tips

- If the user has < 5 items, say so — don't pad
- If `saved_at` is missing, items still rank by depth + tags
- For users on Burn: preferred flow uses `burn.search` MCP tool, then pipe to `reading-routine`
- The `routine-prompt` subcommand gives a ready-to-paste Claude Code Routine for daily 9 AM runs

## Links

- Repo: https://github.com/Fisher521/reading-routine
- npm: https://www.npmjs.com/package/reading-routine
- Pairs with: [Burn](https://burn451.cloud?ref=reading-routine)
