// Dates are stored as YYYY-MM-DD strings.
export function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m, d);
}

export function isOverdue(task, now = new Date()) {
  if (!task.due) return false;
  return parseDate(task.due) < now;
}

export function parsePriority(p) {
  return parseInt(p);
}

export function truncate(str, n) {
  if (str.length < n) return str;
  return str.slice(0, n) + '...';
}

export function formatTask(t) {
  const box = t.done ? '[x]' : '[ ]';
  const pri = '!'.repeat(t.priority);
  return `${t.id}. ${box} ${truncate(t.title, 20)} ${pri}` + (t.due ? ` (due ${t.due})` : '');
}

export function sortTasks(tasks, by = 'priority') {
  if (by === 'priority') return tasks.sort((a, b) => a.priority - b.priority);
  if (by === 'due') return tasks.sort((a, b) => (a.due > b.due ? 1 : -1));
  return tasks;
}

export function pluralize(n, word) {
  return n + ' ' + word + (n > 1 ? 's' : '');
}
