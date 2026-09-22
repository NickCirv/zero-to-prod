![zero-to-prod — Nicholas Ashkar editorial artwork](assets/nicholas-ashkar/banner.png)

# zero-to-prod

Time a self-reported application-building challenge from a generated specification.

Creates a temporary challenge directory with CLAUDE.md, displays a timer and records a personal leaderboard. Five challenge types cover example API, web and CLI projects.


<a id="install"></a>

## Quickstart

Package runtime requirement: Node.js `>=20`. Git is needed to obtain this pinned source checkout.

```bash
git clone https://github.com/NickCirv/zero-to-prod.git
cd zero-to-prod
git checkout cf445ede3f2c6323d46e743552c307efdcf2b7d6
npm install --ignore-scripts
node bin/speedrun.js challenges
```

This source-derived example has not been executed in this review. The command lists challenge specifications without creating or deploying an application.





<a id="commands"></a>

<a id="challenges"></a>

<a id="how-it-works"></a>

<a id="rules"></a>

## Usage

```bash
node bin/speedrun.js leaderboard
node bin/speedrun.js start express-api
```

`start` writes a temporary work directory and asks you to build in another session. `submit` records a manual result. Leaderboard data is stored under `~/.zero-to-prod`.

[Command reference](docs/REFERENCE.md) covers arguments, modes and output controls.


<a id="what-it-is-not"></a>

## Behavior and limits

The implementation does not generate application code, execute tests, deploy or verify a live URL. It detects filenames and asks the user to confirm deployment. The recorded testsPass value is based on the presence of a test-like file, not a test run. Timing results are self-reported practice records, not benchmark evidence. Printed assistant instructions include a permission-bypass flag; review the spec and use your normal approved workflow.

## Development

Declared package scripts:

| Script | Command |
| --- | --- |
| `start` | `node src/index.js` |
| `test` | `node --test` |

The smoke test syntax-checks the entrypoint; it does not exercise CLI behavior or integrations.

## Research

[Source review and claim ledger](docs/RESEARCH.md) records revision `cf445ede3f2c`, inspected files and verification gaps.

## License and attribution

Protected license and attribution files remain unchanged: [LICENSE](https://github.com/NickCirv/zero-to-prod/blob/cf445ede3f2c6323d46e743552c307efdcf2b7d6/LICENSE).

[Artwork credits](assets/nicholas-ashkar/CREDITS.md) · [Nicholas Ashkar — consulting](https://nicholashkar.com/#oxblood-contact)
