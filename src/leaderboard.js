const BOARD_KEY = "bm-board";
const NAME_KEY = "bm-name";

// Online leaderboard (Firebase Firestore). Kapag walang laman ang mga env var,
// local lang ang gagana.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
export const isShared = Boolean(config.apiKey && config.projectId);

let dbPromise;
function getDb() {
  dbPromise =
    dbPromise ||
    (async () => {
      const [{ initializeApp }, { getFirestore }] = await Promise.all([
        import("firebase/app"),
        import("firebase/firestore"),
      ]);
      return getFirestore(initializeApp(config));
    })();
  return dbPromise;
}

export function loadName() {
  try {
    return localStorage.getItem(NAME_KEY) || "";
  } catch {
    return "";
  }
}

export function saveName(name) {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch {
    /* storage may be blocked */
  }
}

export function loadBoard() {
  try {
    const value = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function addEntry(entry) {
  const entries = [...loadBoard(), entry]
    .sort((a, b) => b.score - a.score || a.at - b.at)
    .slice(0, 50);
  try {
    localStorage.setItem(BOARD_KEY, JSON.stringify(entries));
  } catch {
    /* storage may be blocked */
  }
  return entries;
}

function submitLocal(entry) {
  const full = { ...entry, id: Date.now(), at: Date.now() };
  return { board: addEntry(full), id: full.id };
}

// Ibinabalik ang { board, id, error? }. Hindi ito nagtatapon ng error.
export async function submitScore(entry) {
  if (!isShared) return submitLocal(entry);
  try {
    const db = await getDb();
    const { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } =
      await import("firebase/firestore");
    const ref = await addDoc(collection(db, "scores"), {
      name: entry.name,
      score: entry.score,
      total: entry.total,
      createdAt: serverTimestamp(),
    });
    const snap = await getDocs(
      query(collection(db, "scores"), orderBy("score", "desc"), limit(10)),
    );
    return {
      board: snap.docs.map((doc) => {
        const { name, score, total } = doc.data();
        return { id: doc.id, name, score, total };
      }),
      id: ref.id,
    };
  } catch {
    return { ...submitLocal(entry), error: true };
  }
}