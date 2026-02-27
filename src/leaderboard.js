import fs from 'fs'
import path from 'path'
import os from 'os'
import chalk from 'chalk'

const LEADERBOARD_DIR = path.join(os.homedir(), '.zero-to-prod')
const LEADERBOARD_FILE = path.join(LEADERBOARD_DIR, 'leaderboard.json')

function ensureDir() {
  if (!fs.existsSync(LEADERBOARD_DIR)) {
    fs.mkdirSync(LEADERBOARD_DIR, { recursive: true })
  }
}

export function load() {
  ensureDir()
  if (!fs.existsSync(LEADERBOARD_FILE)) {
    return { runs: [] }
  }
  try {
    const raw = fs.readFileSync(LEADERBOARD_FILE, 'utf8')
    return JSON.parse(raw)
  } catch {
    return { runs: [] }
  }
}

export function save(data) {
  ensureDir()
  fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(data, null, 2), 'utf8')
}

export function addRun(run) {
  const data = load()
  data.runs.push({
    ...run,
    date: new Date().toISOString().split('T')[0],
  })
  data.runs.sort((a, b) => a.seconds - b.seconds)
  save(data)
  return data
}

export function display() {
  const data = load()

  if (data.runs.length === 0) {
    console.log(chalk.dim('\n  No runs recorded yet. Start one with: zero-to-prod start <type>\n'))
    return
  }

  console.log()
  console.log(chalk.bold('  LEADERBOARD'))
  console.log(chalk.dim('  ─────────────────────────────────────────────────'))

  const header = [
    chalk.dim('  #'),
    chalk.dim('Challenge'.padEnd(14)),
    chalk.dim('Time'.padEnd(10)),
    chalk.dim('Files'.padEnd(8)),
    chalk.dim('Tests'.padEnd(8)),
    chalk.dim('Date'),
  ].join('  ')

  console.log(header)
  console.log(chalk.dim('  ─────────────────────────────────────────────────'))

  const challengeBests = {}

  data.runs.forEach((run, i) => {
    const isPersonalBest = !challengeBests[run.challenge]
    if (isPersonalBest) challengeBests[run.challenge] = true

    const rank = String(i + 1).padEnd(3)
    const challenge = run.challenge.padEnd(14)
    const time = run.formatted.padEnd(10)
    const files = String(run.filesCreated || '-').padEnd(8)
    const tests = (run.testsPass ? 'PASS' : 'FAIL').padEnd(8)
    const date = run.date

    const row = `  ${rank}  ${challenge}  ${time}  ${files}  ${tests}  ${date}`

    if (i === 0) {
      console.log(chalk.bold.green(row) + (isPersonalBest ? chalk.yellow('  PB') : ''))
    } else if (isPersonalBest) {
      console.log(chalk.cyan(row) + chalk.yellow('  PB'))
    } else {
      console.log(chalk.white(row))
    }
  })

  console.log(chalk.dim('  ─────────────────────────────────────────────────'))
  console.log()
}

export function getPersonalBests() {
  const data = load()
  const bests = {}

  for (const run of data.runs) {
    if (!bests[run.challenge] || run.seconds < bests[run.challenge].seconds) {
      bests[run.challenge] = run
    }
  }

  return bests
}
