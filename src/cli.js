#!/usr/bin/env node
import * as cmds from './commands.js';

const [, , cmd, ...args] = process.argv;

function printHelp() {
  console.log(`taskly - a tiny todo app

Usage:
  taskly add "title" [--due YYYY-MM-DD] [--priority N]
  taskly list [--done | --pending] [--sort priority|due]
  taskly done <id>
  taskly rm <id>
  taskly edit <id> <new title>
  taskly search <text>
  taskly due
  taskly stats
  taskly clear
`);
}

const table = {
  add: cmds.add,
  list: cmds.list,
  ls: cmds.list,
  done: cmds.done,
  rm: cmds.remove,
  remove: cmds.remove,
  edit: cmds.edit,
  search: cmds.search,
  stats: cmds.stats,
  clear: cmds.clear,
};

if (cmd === '--version' || cmd === '-v') {
  console.log('taskly 0.0.1');
  process.exit(0);
}

if (!cmd) {
  printHelp();
}

const fn = table[cmd];
fn(args);
