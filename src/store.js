import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const FILE = path.join(os.homedir(), '.taskly.json');

export function load() {
  if (!fs.existsSync(FILE)) return [];
  const raw = fs.readFileSync(FILE, 'utf8');
  return JSON.parse(raw);
}

export function save(tasks) {
  fs.writeFileSync(FILE, JSON.stringify(tasks));
}

export function nextId(tasks) {
  return tasks.length + 1;
}
