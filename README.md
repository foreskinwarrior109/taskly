# taskly

A tiny command-line todo app in plain Node.js. No dependencies.

> **Heads up:** this repo is full of bugs on purpose. Run the tests, watch them fail, fix them one by one. Good for practice, PR-making, or testing AI coding tools.

## Install

```bash
git clone <your-repo-url>
cd taskly
npm link        # optional: gives you a global `taskly` command
```

Needs Node 18+.

## Usage

```bash
taskly add "buy milk" --due 2026-12-31 --priority 3
taskly list
taskly list --pending --sort due
taskly done 1
taskly edit 1 buy oat milk
taskly search milk
taskly stats
taskly clear          # removes completed tasks
taskly rm 1
```

Or without linking: `node src/cli.js <command>`.

## Where tasks are stored

By default in `~/.taskly.json`. Set `TASKLY_FILE` to use a different file:

```bash
TASKLY_FILE=./my-tasks.json taskly list
```

## Tests

```bash
npm test
```

Right now most of them fail. That's the point.

## Contributing

1. Pick a failing test
2. Fix the bug
3. Open a PR

Found a bug that has no test yet? Add the test first, then fix it.

## License

MIT
