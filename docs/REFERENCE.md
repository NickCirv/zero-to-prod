# Command reference

Use `node bin/speedrun.js` from the pinned source checkout described in the [README](../README.md). The entries below describe the inspected implementation.

| Command or argument | Behavior |
| --- | --- |
| `challenges` | List the built-in project challenges. |
| `start TYPE` | Select a challenge, write its project instructions and start the challenge workflow. |
| `leaderboard` | Display locally recorded submissions. |
| `submit` | Record a completion claim and metadata; it does not independently verify deployment or execute the tests. |
| `Test status` | The testsPass field is inferred from test-file presence, not successful execution. |

For prerequisites, file writes, external services and known limitations, see [Behavior and limits](../README.md#behavior-and-limits).

Implementation: [src/index.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/index.js), [src/runner.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/runner.js), [src/leaderboard.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/leaderboard.js); [review evidence](RESEARCH.md).
