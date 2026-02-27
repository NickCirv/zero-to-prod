import fs from 'fs'
import path from 'path'
import os from 'os'
import readline from 'readline'
import chalk from 'chalk'
import ora from 'ora'
import { start, stop, elapsed } from './timer.js'
import { getChallenge } from './challenges.js'
import { addRun } from './leaderboard.js'

const DEPLOY_SIGNALS = [
  'render.yaml',
  'vercel.json',
  'Dockerfile',
  'dockerfile',
  '.github/workflows',
  'fly.toml',
  'railway.toml',
]

const TEST_FILES = [
  '.test.js',
  '.test.ts',
  '.spec.js',
  '.spec.ts',
  '_test.py',
  'test_.py',
]

function countFiles(dir, exts) {
  let count = 0
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    for (const entry of entries) {
      if (entry.isFile()) {
        const name = entry.name
        if (!exts || exts.some((ext) => name.endsWith(ext))) count++
      }
    }
  } catch {
    // directory might not exist yet
  }
  return count
}

function hasDeployConfig(dir) {
  for (const signal of DEPLOY_SIGNALS) {
    if (fs.existsSync(path.join(dir, signal))) {
      return signal
    }
  }
  return null
}

function hasTestFile(dir) {
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    for (const entry of entries) {
      if (entry.isFile() && TEST_FILES.some((ext) => entry.name.includes(ext))) {
        return true
      }
    }
  } catch {
    // ignore
  }
  return false
}

function createWorkDir(type) {
  const base = path.join(os.tmpdir(), `zero-to-prod-${type}-${Date.now()}`)
  fs.mkdirSync(base, { recursive: true })
  return base
}

function writeChallengeSpec(dir, challenge) {
  fs.writeFileSync(path.join(dir, 'CLAUDE.md'), challenge.spec, 'utf8')
}

function prompt(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    })
    rl.question(question, (answer) => {
      rl.close()
      resolve(answer.trim().toLowerCase())
    })
  })
}

function printStatus(workDir, startTime) {
  const totalFiles = countFiles(workDir, null) - 1 // exclude CLAUDE.md
  const hasTest = hasTestFile(workDir)
  const deployConfig = hasDeployConfig(workDir)

  process.stdout.write('\x1B[2K\r')
  process.stdout.write(
    [
      chalk.bold.yellow(`  ${elapsed(startTime)}`),
      chalk.dim('|'),
      chalk.white(`${totalFiles} files`),
      chalk.dim('|'),
      hasTest ? chalk.green('tests') : chalk.dim('no tests'),
      chalk.dim('|'),
      deployConfig ? chalk.green(`deploy: ${deployConfig}`) : chalk.dim('no deploy config'),
    ].join('  ')
  )
}

export async function runSpeedrun(type) {
  const challenge = getChallenge(type)

  if (!challenge) {
    console.error(chalk.red(`\n  Unknown challenge: ${type}`))
    console.log(chalk.dim('  Available: express-api, react-app, next-app, flask-api, cli-tool\n'))
    process.exit(1)
  }

  const workDir = createWorkDir(type)
  writeChallengeSpec(workDir, challenge)

  console.log()
  console.log(chalk.bold.white(`  ZERO-TO-PROD SPEEDRUN`))
  console.log(chalk.dim(`  Challenge: `) + chalk.cyan(challenge.name))
  console.log(chalk.dim(`  Stack: `) + chalk.white(challenge.stack))
  console.log()
  console.log(chalk.bold.yellow(`  Working directory:`))
  console.log(chalk.white(`  ${workDir}`))
  console.log()
  console.log(chalk.dim('  ─────────────────────────────────────────────'))
  console.log()
  console.log(chalk.bold('  HOW TO RUN'))
  console.log()
  console.log(chalk.white('  1. Open a new terminal'))
  console.log(chalk.white(`  2. cd ${workDir}`))
  console.log(chalk.white('  3. claude --dangerously-skip-permissions'))
  console.log()
  console.log(chalk.dim('  CLAUDE.md contains the full challenge spec.'))
  console.log(chalk.dim('  Claude will read it and start building.'))
  console.log()
  console.log(chalk.dim('  ─────────────────────────────────────────────'))
  console.log()

  const ready = await prompt(chalk.bold.green('  Ready? Press Enter to start the timer...'))
  void ready

  const startTime = start()

  console.log()
  console.log(chalk.bold.red('  GO GO GO'))
  console.log()
  console.log(chalk.dim('  Monitoring your directory for progress...'))
  console.log(chalk.dim('  Press Ctrl+C to abort\n'))

  // Live status ticker
  const ticker = setInterval(() => {
    printStatus(workDir, startTime)
  }, 1000)

  let deployed = false
  let attempts = 0

  // Check for deploy config every 5 seconds and prompt user
  const deployChecker = setInterval(async () => {
    const deployConfig = hasDeployConfig(workDir)
    const totalFiles = countFiles(workDir, null) - 1

    if (!deployed && deployConfig && totalFiles >= 5) {
      attempts++
      if (attempts === 1) {
        clearInterval(ticker)
        process.stdout.write('\n\n')
        console.log(chalk.bold.green(`  Deploy config detected: ${deployConfig}`))
        console.log(chalk.white(`  Files created: ${totalFiles}`))
        console.log(chalk.white(`  Tests found: ${hasTestFile(workDir) ? 'yes' : 'no'}`))
        console.log()

        const confirm = await prompt(chalk.bold.yellow('  Confirm deployed? (y/n): '))

        if (confirm === 'y' || confirm === 'yes') {
          deployed = true
          clearInterval(deployChecker)

          const result = stop(startTime)
          const totalFilesCount = countFiles(workDir, null) - 1
          const testsPass = hasTestFile(workDir)

          console.log()
          console.log(chalk.bold.green('  SPEEDRUN COMPLETE'))
          console.log()
          console.log(chalk.bold.yellow(`  TIME: ${result.formatted}`))
          console.log(chalk.dim(`  Files: ${totalFilesCount} | Tests: ${testsPass ? 'yes' : 'no'}`))
          console.log(chalk.dim(`  Challenge: ${type}`))
          console.log()

          const runData = {
            challenge: type,
            seconds: result.seconds,
            formatted: result.formatted,
            filesCreated: totalFilesCount,
            testsPass,
            workDir,
          }

          addRun(runData)

          console.log(chalk.dim('  Run saved to leaderboard.'))
          console.log(chalk.dim('  View with: zero-to-prod leaderboard\n'))
          process.exit(0)
        } else {
          console.log(chalk.dim('\n  Continuing run...\n'))
          attempts = 0
          // restart ticker
          setInterval(() => {
            printStatus(workDir, startTime)
          }, 1000)
        }
      }
    }
  }, 5000)

  // Handle ctrl+c
  process.on('SIGINT', async () => {
    clearInterval(ticker)
    clearInterval(deployChecker)
    process.stdout.write('\n\n')

    const result = stop(startTime)
    console.log(chalk.bold.red('  Run aborted.'))
    console.log(chalk.dim(`  Time elapsed: ${result.formatted}`))
    console.log(chalk.dim(`  Work saved at: ${workDir}\n`))
    process.exit(0)
  })
}
