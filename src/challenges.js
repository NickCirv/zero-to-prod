export const challenges = {
  'express-api': {
    name: 'Express API',
    description: 'REST API with auth, CRUD, tests, and deploy config',
    stack: 'Node.js + Express + SQLite + JWT',
    criteria: {
      routes: 5,
      auth: true,
      tests: 3,
      deployConfig: ['render.yaml'],
    },
    spec: `# Challenge: Express API Speedrun

## Goal
Build a production-ready REST API from scratch. Clock is ticking.

## Requirements
- Express.js REST API
- JWT authentication (register + login routes)
- SQLite database with at least 2 resource tables
- CRUD endpoints for at least one resource (min 5 routes total)
- At least 3 passing tests (use vitest or jest)
- render.yaml deploy configuration

## Completion Criteria
- [ ] 5+ routes (GET, POST, PUT/PATCH, DELETE + auth routes)
- [ ] JWT auth middleware protecting at least 2 routes
- [ ] SQLite database with schema migrations
- [ ] 3+ passing tests
- [ ] render.yaml present

## Stack Suggestion
Express, better-sqlite3, jsonwebtoken, bcrypt, vitest

Build it. Ship it. Stop the clock.`,
  },

  'react-app': {
    name: 'React Dashboard',
    description: 'Dashboard with routing, state management, responsive design',
    stack: 'React + Vite + React Router',
    criteria: {
      pages: 3,
      responsive: true,
      deployConfig: ['vercel.json'],
    },
    spec: `# Challenge: React Dashboard Speedrun

## Goal
Build a responsive React dashboard from scratch. Clock is ticking.

## Requirements
- React + Vite project
- At least 3 pages/views with React Router
- Global state management (Context or Zustand)
- Responsive design (mobile + desktop)
- vercel.json deploy configuration

## Completion Criteria
- [ ] 3+ pages (Dashboard, Detail view, Settings or similar)
- [ ] React Router with navigation
- [ ] State management with persistence
- [ ] Responsive layout (works on mobile)
- [ ] vercel.json present

## Stack Suggestion
React 18, Vite, React Router v6, Zustand or Context API, CSS Modules or Tailwind

Build it. Ship it. Stop the clock.`,
  },

  'next-app': {
    name: 'Next.js Blog',
    description: 'Blog with SSG, markdown rendering, SEO meta, and Docker',
    stack: 'Next.js + MDX + Docker',
    criteria: {
      pages: 5,
      markdown: true,
      seo: true,
      deployConfig: ['Dockerfile'],
    },
    spec: `# Challenge: Next.js Blog Speedrun

## Goal
Build a production Next.js blog with static generation. Clock is ticking.

## Requirements
- Next.js 14+ app router
- At least 5 pages (home, blog list, blog post, about, 404)
- Markdown/MDX rendering for blog posts (at least 2 sample posts)
- SEO meta tags (title, description, og:image)
- Dockerfile for containerised deployment

## Completion Criteria
- [ ] 5+ pages using app router
- [ ] Markdown rendering working with syntax highlighting
- [ ] SEO meta on every page
- [ ] Static site generation for blog posts
- [ ] Dockerfile present and builds successfully

## Stack Suggestion
Next.js 14, next-mdx-remote or @next/mdx, gray-matter, rehype-highlight

Build it. Ship it. Stop the clock.`,
  },

  'flask-api': {
    name: 'Flask API',
    description: 'Python REST API with auth, SQLAlchemy, tests, and Docker',
    stack: 'Python + Flask + SQLAlchemy + Docker',
    criteria: {
      endpoints: 5,
      auth: true,
      tests: 3,
      deployConfig: ['Dockerfile'],
    },
    spec: `# Challenge: Flask API Speedrun

## Goal
Build a production-ready Python REST API from scratch. Clock is ticking.

## Requirements
- Flask REST API with blueprints
- JWT or session-based authentication
- SQLAlchemy ORM with at least 2 models
- At least 5 endpoints
- At least 3 passing tests (use pytest)
- Dockerfile for containerised deployment

## Completion Criteria
- [ ] 5+ endpoints (including auth endpoints)
- [ ] Auth protecting at least 2 routes
- [ ] SQLAlchemy models with relationships
- [ ] 3+ passing pytest tests
- [ ] Dockerfile present and builds successfully

## Stack Suggestion
Flask, SQLAlchemy, Flask-JWT-Extended or Flask-Login, pytest, python-dotenv

Build it. Ship it. Stop the clock.`,
  },

  'cli-tool': {
    name: 'CLI Tool',
    description: 'npm-publishable CLI with 3+ subcommands, tests, and --help',
    stack: 'Node.js + Commander',
    criteria: {
      commands: 3,
      tests: true,
      help: true,
      deployConfig: ['package.json bin field'],
    },
    spec: `# Challenge: CLI Tool Speedrun

## Goal
Build a useful, publishable npm CLI tool from scratch. Clock is ticking.

## Requirements
- Node.js CLI using commander or yargs
- At least 3 subcommands (with real, useful functionality)
- --help output for every command
- At least 3 passing tests
- package.json with bin field pointing to entry

## Completion Criteria
- [ ] 3+ subcommands with distinct functionality
- [ ] --help works for root and all subcommands
- [ ] 3+ passing tests (vitest or jest)
- [ ] package.json with name, version, bin, and description
- [ ] Works when run via \`node bin/index.js\`

## Stack Suggestion
Commander v12, chalk, ora, vitest, inquirer (optional)

Build it. Ship it. Stop the clock.`,
  },
}

export function getChallenge(type) {
  return challenges[type] || null
}

export function listChallenges() {
  return Object.entries(challenges).map(([key, c]) => ({
    key,
    name: c.name,
    description: c.description,
    stack: c.stack,
  }))
}
