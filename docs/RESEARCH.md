# Source review — zero-to-prod

## Revision and method

Inspected public commit: [`cf445ede3f2c6323d46e743552c307efdcf2b7d6`](https://github.com/NickCirv/zero-to-prod/commit/cf445ede3f2c6323d46e743552c307efdcf2b7d6). Source tree: `63da6a9f9bd74eeccaea9003b542fa5e256f93b6`. Capture scope: all eligible text files; 11 of 11 eligible files.

This review read captured implementation and documentation. It did not install dependencies, execute project commands, call project APIs, check package publication or establish live CI status. Examples are source-derived, not captured execution transcripts.

## Claim ledger

| Claim | Evidence | Status |
| --- | --- | --- |
| Challenge listing and commands | [src/index.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/index.js) | Verified in inspected source; execution unverified |
| Temporary scaffold, file-presence checks and self-report prompt | [src/runner.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/runner.js) | Verified in inspected source; execution unverified |
| Local leaderboard persistence | [src/leaderboard.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/leaderboard.js) | Verified in inspected source; execution unverified |

## Findings and verification gaps

The implementation does not generate application code, execute tests, deploy or verify a live URL. It detects filenames and asks the user to confirm deployment. The recorded testsPass value is based on the presence of a test-like file, not a test run. Timing results are self-reported practice records, not benchmark evidence. Printed assistant instructions include a permission-bypass flag; review the spec and use your normal approved workflow.

The captured smoke test only asks Node to syntax-check the entrypoint. It does not exercise behavior, integrations or failure paths. Neither that test nor installation was run in this review.

| Dimension | Result |
| --- | --- |
| Purpose and documented commands | Partially verified: static source inspection |
| Clean installation and examples | Unverified |
| Test suite and live CI | Unverified |
| Performance and security guarantees | Unverified |
| Publication | Local documentation only |

## Documentation inventory

- [README.md](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/README.md) — Rewritten; historic section anchors retained where practical.
- [LICENSE](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/LICENSE) — protected document preserved unchanged.

## Captured source inventory

- [LICENSE](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/LICENSE) — Git blob `481c289c06c96c07330f8c7dedd847c5c07ca384`.
- [README.md](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/README.md) — Git blob `47afc79e7f12c4766f25e1c462c58b0494c650ce`.
- [package.json](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/package.json) — Git blob `7bf360d4482342aea0bbbfed4d5680540ec83270`.
- [.github/workflows/ci.yml](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/.github/workflows/ci.yml) — Git blob `44515034a394670de44454a7a1bd2c7ef0c9836e`.
- [bin/speedrun.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/bin/speedrun.js) — Git blob `73dc7bfbd293de1a27d6b7edae07dd23c6021fe4`.
- [src/challenges.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/challenges.js) — Git blob `b5cd6c76be4e85a9d689b3b000356a477a4fdb1d`.
- [src/index.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/index.js) — Git blob `61d4542d5c3952b8d644aa0a40828f434ffd421e`.
- [src/leaderboard.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/leaderboard.js) — Git blob `164df308a4c616e462dac7b5340aff7f4833f5f7`.
- [src/runner.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/runner.js) — Git blob `197f6c94d226efc629e14fcc9fb8f1770b98fd0f`.
- [src/timer.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/src/timer.js) — Git blob `3d52ee85a0c285119625e778630fbb5743faf07b`.
- [test/smoke.test.js](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/test/smoke.test.js) — Git blob `72bf7a4327360cfb4420f875a9b5d8fe70db5406`.

## Scope boundary

Capture excludes lockfiles, binary artwork, generated output, vendored dependencies and files above the acquisition size limit. The tree records their existence; no verification claim is made for omitted content. Protected documents and historical records are not replaced.

## Reference coverage

Added [command reference](REFERENCE.md) from the argument parser, command handlers and source-defined help at the pinned revision. README examples remain unexecuted.
