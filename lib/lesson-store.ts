// ── THE DEVICE'S DURABLE COPY OF A WHOLE LESSON ─────────────────────────────
//
// The Cache API is allowed to evict a lesson when the device is low on space.
// This store is not: IndexedDB lives with the learner's own data, and the audio
// is a Blob inside the record, so a lesson saved on Wi-Fi still plays on a
// phone that has been offline for a week.
//
// Records are scoped by learner id, like the older localStorage packs: a shared
// school handset must not show one pupil's saved lesson to the next. Audio is
// keyed by frame id; the pack itself (text, pictures' specs, questions and
// answers) travels with it so nothing has to be fetched to open it.
import type { OfflinePack } from "./offline-pack";

export interface StoredLesson {
  /** `${learnerId}:${conceptId}` — one record per learner and lesson. */
  key: string;
  learnerId: string;
  conceptId: string;
  title: string;
  subject: string | null;
  /** Every byte this record uses: pack JSON plus audio Blobs. */
  bytes: number;
  savedAt: number;
  pack: OfflinePack;
  audio: Record<string, Blob>;
}

const DB_NAME = "openmind-lessons";
const STORE = "lessons";
const VERSION = 1;

function available(): boolean {
  return typeof indexedDB !== "undefined";
}

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "key" });
        store.createIndex("learnerId", "learnerId", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("This browser could not open its lesson store."));
    request.onblocked = () => reject(new Error("Close the other OpenMind tab, then try again."));
  });
}

function done<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("The lesson store did not answer."));
  });
}

const recordKey = (learnerId: string, conceptId: string) => `${learnerId}:${conceptId}`;

/** Ask the browser not to treat this origin as disposable. Best effort: a
 *  refusal does not stop the save, and must not be reported as a failed one. */
export async function askToKeep(): Promise<boolean> {
  try { return (await navigator.storage?.persist?.()) ?? false; } catch { return false; }
}

export async function saveStoredLesson(record: Omit<StoredLesson, "key">): Promise<void> {
  if (!available()) throw new Error("This browser cannot keep a lesson on the device.");
  const db = await open();
  try {
    await done(db.transaction(STORE, "readwrite").objectStore(STORE).put({ ...record, key: recordKey(record.learnerId, record.conceptId) }));
  } finally { db.close(); }
}

export async function getStoredLesson(learnerId: string, conceptId: string): Promise<StoredLesson | null> {
  if (!available()) return null;
  const db = await open();
  try {
    const record = await done(db.transaction(STORE, "readonly").objectStore(STORE).get(recordKey(learnerId, conceptId)));
    return (record as StoredLesson | undefined) ?? null;
  } finally { db.close(); }
}

export async function listStoredLessons(learnerId: string): Promise<StoredLesson[]> {
  if (!available()) return [];
  const db = await open();
  try {
    const all = await done(db.transaction(STORE, "readonly").objectStore(STORE).index("learnerId").getAll(learnerId));
    return (all as StoredLesson[]).sort((a, b) => b.savedAt - a.savedAt);
  } finally { db.close(); }
}

export async function deleteStoredLesson(learnerId: string, conceptId: string): Promise<void> {
  if (!available()) return;
  const db = await open();
  try {
    await done(db.transaction(STORE, "readwrite").objectStore(STORE).delete(recordKey(learnerId, conceptId)));
  } finally { db.close(); }
}

/** Hand-back on a shared phone: remove this learner's whole lesson store. */
export async function clearStoredLessons(learnerId: string): Promise<void> {
  if (!available()) return;
  const db = await open();
  try {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const keys = await done(store.index("learnerId").getAllKeys(learnerId));
    await Promise.all(keys.map((key) => done(store.delete(key))));
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally { db.close(); }
}
