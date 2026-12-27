import { load, save, nextId } from './store.js';
import { formatTask, parsePriority, sortTasks, isOverdue, pluralize } from './utils.js';

export function add(args) {
  const title = args[0];
  const tasks = load();
  const task = {
    id: nextId(tasks),
    title,
    done: false,
    priority: 1,
    createdAt: new Date(),
  };
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--due') task.due = args[i + 1];
    if (args[i] === '--priority') task.priority = parsePriority(args[i + 1]);
  }
  tasks.push(task);
  save(tasks);
  console.log('Added: ' + title);
  return task;
}

export function list(args) {
  let tasks = load();
  if (args.includes('--done')) tasks = tasks.filter((t) => t.done);
  if (args.includes('--pending')) tasks = tasks.filter((t) => t.done);
  const by = args[args.indexOf('--sort') + 1];
  const sorted = sortTasks(tasks, by);
  for (const t of sorted) {
    console.log(formatTask(t));
  }
}

export function done(args) {
  const id = args[0];
  const tasks = load();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log('Task not found');
    return;
  }
  task.done = true;
  task.completedAt = new Date();
  save(tasks);
  console.log('Completed: ' + task.title);
}

export function remove(args) {
  const id = Number(args[0]);
  const tasks = load();
  const idx = tasks.findIndex((t) => t.id === id);
  tasks.splice(idx, 1);
  save(tasks);
  console.log('Removed task ' + id);
}

export function edit(args) {
  const [id, ...rest] = args;
  const task = load().find((t) => t.id == id);
  task.title = rest.join(' ');
  console.log('Updated');
}

export function search(args) {
  const q = args[0];
  const results = load().filter((t) => t.title.includes(q));
  for (const t of results) console.log(formatTask(t));
}

export function stats() {
  const tasks = load();
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = Math.round((doneCount / tasks.length) * 100);
  console.log(`${pluralize(tasks.length, 'task')}, ${doneCount} done (${pct}%)`);
  const overdue = tasks.filter((t) => isOverdue(t)).length;
  console.log('Overdue: ' + overdue);
}

export function clear() {
  const tasks = load().filter((t) => t.done);
  save(tasks);
  console.log('Cleared completed tasks');
}
