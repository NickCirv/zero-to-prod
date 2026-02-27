![Banner](banner.svg)

# zero-to-prod

> Empty directory to deployed app. How fast can you go?

The AI coding speedrun. Start with nothing. End with a deployed, tested, production application. Clock is ticking.

## Quick Start

```bash
# Start a speedrun
npx zero-to-prod start express-api

# Check the leaderboard
npx zero-to-prod leaderboard
```

## Challenges

| Challenge | Build This | Completion Criteria |
|-----------|-----------|-------------------|
| express-api | REST API with auth | 5+ routes, JWT, tests, deploy config |
| react-app | Dashboard with routing | 3+ pages, responsive, deploy config |
| next-app | Blog with SSG | 5+ pages, markdown, SEO, Dockerfile |
| flask-api | Python API with auth | 5+ endpoints, SQLAlchemy, tests |
| cli-tool | Published npm CLI | 3+ commands, tests, --help |

## Leaderboard

| # | Challenge | Time | Date |
|---|-----------|------|------|
| 1 | express-api | 2m 11s | 2026-02-27 |
| 2 | cli-tool | 3m 05s | 2026-02-27 |
| 3 | react-app | 4m 23s | 2026-02-27 |

*Submit your times with `npx zero-to-prod submit`*

## How It Works

1. Run `zero-to-prod start <challenge>`
2. A working directory is created with a `CLAUDE.md` challenge spec inside
3. Open Claude Code in that directory — it reads the spec and starts building
4. The timer tracks your directory for files, tests, and deploy config
5. When deploy config is detected, confirm you've deployed — timer stops
6. Your run is saved locally

## Rules

1. Start from an **empty directory** — no templates, no boilerplate
2. Use **Claude Code** (or any AI coding tool)
3. App must **pass tests** and have **deploy configuration**
4. Time stops when you **confirm deployment**

## Commands

```bash
zero-to-prod start <type>    # Start a speedrun
zero-to-prod challenges      # List all challenges with specs
zero-to-prod leaderboard     # View your personal best times
zero-to-prod submit          # Manually log a run
```

## Requirements

- Node.js 18+
- Claude Code installed (`npm install -g @anthropic-ai/claude-code`)

## Related

- [one-prompt-saas](https://github.com/NickCirv/one-prompt-saas) — Full SaaS from one prompt
- [vibe-coding](https://github.com/NickCirv/vibe-coding) — Track your coding ratio

## License

MIT — NickCirv
