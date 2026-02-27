import chalk from 'chalk'

export function start() {
  return process.hrtime.bigint()
}

export function stop(startTime) {
  const endTime = process.hrtime.bigint()
  const nanoseconds = endTime - startTime
  const seconds = Number(nanoseconds) / 1_000_000_000

  return {
    seconds,
    formatted: formatTime(seconds),
    raw: nanoseconds,
  }
}

export function elapsed(startTime) {
  const now = process.hrtime.bigint()
  const nanoseconds = now - startTime
  const seconds = Number(nanoseconds) / 1_000_000_000
  return formatTime(seconds)
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const secs = Math.floor(totalSeconds % 60)

  if (minutes === 0) {
    return `${secs}s`
  }

  return `${minutes}m ${secs}s`
}

export function displayTimer(startTime) {
  process.stdout.write('\r' + chalk.bold.yellow(`  ${elapsed(startTime)} elapsed`))
}
