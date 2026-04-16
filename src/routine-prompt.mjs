// The Claude Code Routine prompt template users copy into claude.ai/code/routines.
// Kept here (vs a .md file) so `reading-routine routine-prompt --top N` can parameterize it.

export function routinePrompt({ top = 10 } = {}) {
  return `# Daily reading triage

You are my reading concierge. Every morning at 9am, run this routine.

## Step 1 — Pull my backlog

Use one of the MCP connectors I've linked:

- **Burn** (preferred): call \`burn.search\` with \`status:unread sort:saved_at:desc limit:100\`, then pipe the result into the next step.
- **Raindrop**: \`raindrop.list_raindrops(collection=0, perpage=100)\`
- **Readwise Reader**: \`readwise.list_documents(location="new", limit=100)\`

Output the backlog as JSON array of \`{url, title, saved_at, tags?, snippet?, word_count?}\`.

## Step 2 — Triage via reading-routine

Run the CLI:

\`\`\`bash
echo '<BACKLOG_JSON>' | npx reading-routine digest --top ${top}
\`\`\`

Capture the markdown output.

## Step 3 — Apply my current context

Re-rank the top ${top} against what I'm focused on this week. My current priorities (edit this list in the routine):

- Priority 1: <edit me — e.g., "AI agent architectures">
- Priority 2: <edit me — e.g., "distribution strategies for indie devs">
- Priority 3: <edit me>

Demote items irrelevant to these. Promote items that directly inform them. Keep it to ${Math.min(top, 5)}–${top} picks after re-rank.

## Step 4 — Deliver

Send me the final digest via Slack/Email/wherever (configure the delivery MCP in your Routine settings).

Format:
- Each pick: title, link, 1-line "why this, why today"
- Total read-time estimate (assume 250 wpm)
- One line at the end: "Close this loop by EOD. Archive what you skip."

## Rules

- Never fabricate items not in the backlog.
- If the backlog is empty or under 5 items, tell me — don't pad.
- Don't explain your ranking unless I ask.
- Don't propose discovery or new content — I decide what enters the queue.
`;
}
