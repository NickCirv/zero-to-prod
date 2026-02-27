import { program } from 'commander'
import chalk from 'chalk'
import { runSpeedrun } from './runner.js'
import { display as displayLeaderboard } from './leaderboard.js'
import { listChallenges } from './challenges.js'
import { addRun } from './leaderboard.js'
import readline from 'readline'

function prompt(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    })
    rl.question(question, (answer) => {
      rl.close()
      resolve(answer.trim())
    })
  })
}

export function run() {
  program
    .name('zero-to-prod')
    .description('Empty directory to deployed app. How fast can you go?')
    .version('1.0.0')

  program
    .command('start <type>')
    .description('Start a speedrun (type: express-api, react-app, next-app, flask-api, cli-tool)')
    .action(async (type) => {
      await runSpeedrun(type)
    })

  program
    .command('challenges')
    .description('List all available challenges')
    .action(() => {
      const all = listChallenges()
      console.log()
      console.log(chalk.bold('  CHALLENGES'))
      console.log()

      for (const c of all) {
        console.log(chalk.bold.cyan(`  ${c.key}`))
        console.log(chalk.white(`    ${c.description}`))
        console.log(chalk.dim(`    Stack: ${c.stack}`))
        console.log()
      }
    })

  program
    .command('leaderboard')
    .description('Show your personal leaderboard')
    .action(() => {
      displayLeaderboard()
    })

  program
    .command('submit')
    .description('Manually submit a run to the leaderboard')
    .action(async () => {
      const all = listChallenges()
      const keys = all.map((c) => c.key).join(', ')

      console.log()
      const type = await prompt(chalk.white(`  Challenge type (${keys}): `))
      const minutes = await prompt(chalk.white('  Minutes: '))
      const seconds = await prompt(chalk.white('  Seconds: '))
      const filesStr = await prompt(chalk.white('  Files created: '))
      const testsStr = await prompt(chalk.white('  Tests passing? (y/n): '))

      const totalSeconds = parseInt(minutes || '0') * 60 + parseInt(seconds || '0')
      const mins = Math.floor(totalSeconds / 60)
      const secs = totalSeconds % 60
      const formatted = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`

      const run = {
        challenge: type,
        seconds: totalSeconds,
        formatted,
        filesCreated: parseInt(filesStr || '0'),
        testsPass: testsStr.toLowerCase() === 'y' || testsStr.toLowerCase() === 'yes',
        manual: true,
      }

      addRun(run)
      console.log()
      console.log(chalk.bold.green(`  Run submitted: ${type} in ${formatted}`))
      console.log(chalk.dim('  View with: zero-to-prod leaderboard\n'))
    })

  program.addHelpText(
    'after',
    `
${chalk.bold('Examples:')}
  ${chalk.cyan('$ zero-to-prod start express-api')}    Start the Express API speedrun
  ${chalk.cyan('$ zero-to-prod start cli-tool')}       Start the CLI Tool speedrun
  ${chalk.cyan('$ zero-to-prod leaderboard')}          View your best times
  ${chalk.cyan('$ zero-to-prod challenges')}           List all challenges
`
  )

  program.parse()
}
