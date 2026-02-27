![Banner](banner.svg)

# zero-to-prod

> Empty dir to deployed app. Speedrun.

[![npm version](https://img.shields.io/npm/v/zero-to-prod?color=F87171&label=npm)](https://www.npmjs.com/package/zero-to-prod)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/NickCirv/zero-to-prod?style=flat)](https://github.com/NickCirv/zero-to-prod/stargazers)

## The Problem

Everyone says AI makes you 10x faster. Nobody's actually timing it. zero-to-prod is the coding speedrun — start the clock, build with Claude, deploy, stop the clock. Empty directory to production. How fast can you go?

## Quick Start

```bash
# Start a speedrun
npx zero-to-prod start express-api

# Check your personal bests
npx zero-to-prod leaderboard
```

No API key needed. Just Node.js 18+ and Claude Code.

## Example Output

```
$ npx zero-to-prod start express-api

  Challenge: express-api
  Build a REST API with JWT auth, 5+ routes, tests, and deploy config.

  Working directory: /tmp/zero-to-prod-express-api-1709123456/
  CLAUDE.md written. Open Claude Code in that directory to begin.

  Timer started. GO.
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Watching for: tests ✗  deploy config ✗  routes ✗
  Elapsed: 00:01:47

  [Tests detected] ✓
  [Deploy config detected] ✓
  [5+ routes detected] ✓

  Confirm deployment? (y/n): y

  Run complete: 2m 11s
  Personal best for express-api! Saved.
```

## Challenges

| Challenge | Build This | Completion Criteria |
|-----------|-----------|-------------------|
| `express-api` | REST API with auth | 5+ routes, JWT, tests, deploy config |
| `react-app` | Dashboard with routing | 3+ pages, responsive, deploy config |
| `next-app` | Blog with SSG | 5+ pages, markdown, SEO, Dockerfile |
| `flask-api` | Python API with auth | 5+ endpoints, SQLAlchemy, tests |
| `cli-tool` | Published npm CLI | 3+ commands, tests, --help |

## Features

- **Auto-generated challenge spec** — `CLAUDE.md` tells Claude exactly what to build
- **Live file watcher** — detects tests, deploy config, and routes as you build
- **Personal leaderboard** — tracks your best times per challenge
- **No cheating** — must start from an empty directory, timer starts immediately
- **Any AI tool** — optimised for Claude Code but works with any coding assistant

## How It Works

1. Run `zero-to-prod start <challenge>`
2. A directory is created with a `CLAUDE.md` challenge spec inside
3. Open Claude Code in that directory — it reads the spec and starts building
4. The timer watches for files, tests, and deploy config
5. When criteria are met, confirm deployment — timer stops
6. Run is saved to your local leaderboard

## Rules

1. Start from an **empty directory** — no templates, no boilerplate
2. Use **Claude Code** (or any AI coding tool)
3. App must **pass tests** and have **deploy configuration**
4. Time stops when you **confirm deployment**

## Commands

```bash
zero-to-prod start <type>    # Start a speedrun
zero-to-prod challenges      # List all challenges with specs
zero-to-prod leaderboard     # View personal best times
zero-to-prod submit          # Manually log a run
```

## Requirements

- Node.js 18+
- Claude Code installed (`npm install -g @anthropic-ai/claude-code`)

## See Also

- [one-prompt-saas](https://github.com/NickCirv/one-prompt-saas) — Full SaaS from one prompt
- [sleep-and-ship](https://github.com/NickCirv/sleep-and-ship) — Ship while you sleep
- [100x-dev](https://github.com/NickCirv/100x-dev) — Track your AI productivity multiplier
- [vibe-coding](https://github.com/NickCirv/vibe-coding) — Track your coding ratio

## License

MIT — [NickCirv](https://github.com/NickCirv)
