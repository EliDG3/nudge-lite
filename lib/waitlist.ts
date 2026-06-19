import { promises as fs } from "fs";
import path from "path";

export type WaitlistEntry = {
  email: string;
  timestamp: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "waitlist.json");

const locks = new Map<string, Promise<unknown>>();

async function withLock<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const previous = locks.get(key) ?? Promise.resolve();
  const next = previous.then(fn, fn);
  locks.set(
    key,
    next.catch(() => undefined)
  );
  try {
    return await next;
  } finally {
    if (locks.get(key) === next.catch(() => undefined)) {
      locks.delete(key);
    }
  }
}

async function ensureFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE_PATH);
  } catch {
    await fs.writeFile(FILE_PATH, "[]", "utf8");
  }
}

async function readAll(): Promise<WaitlistEntry[]> {
  await ensureFile();
  const raw = await fs.readFile(FILE_PATH, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WaitlistEntry[]) : [];
  } catch {
    return [];
  }
}

export async function appendEntry(
  email: string
): Promise<WaitlistEntry> {
  return withLock("waitlist", async () => {
    const entries = await readAll();
    const entry: WaitlistEntry = {
      email,
      timestamp: new Date().toISOString(),
    };
    entries.push(entry);
    await fs.writeFile(
      FILE_PATH,
      JSON.stringify(entries, null, 2),
      "utf8"
    );
    return entry;
  });
}
