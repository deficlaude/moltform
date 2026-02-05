/**
 * Server-side session store.
 * Uses in-memory Map for dev. Replace with Vercel KV for production.
 * TTL: 24 hours.
 */

interface StoredSession {
  id: string;
  email?: string;
  files: {
    soul: string;
    user: string;
    memory: string;
  };
  coherence?: {
    coherent: boolean;
    issues: Array<{
      type: string;
      severity: string;
      description: string;
      suggestion: string;
      files_affected: string[];
    }>;
  };
  paidAt?: string;
  regenUsed?: boolean;
  createdAt: string;
  expiresAt: string;
}

// In-memory store (dev only — resets on server restart)
const store = new Map<string, StoredSession>();

const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function cleanup() {
  const now = Date.now();
  for (const [key, val] of store) {
    if (new Date(val.expiresAt).getTime() < now) {
      store.delete(key);
    }
  }
}

export function storeSession(
  id: string,
  data: Omit<StoredSession, "id" | "createdAt" | "expiresAt">
): StoredSession {
  cleanup();
  const session: StoredSession = {
    ...data,
    id,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + TTL_MS).toISOString(),
  };
  store.set(id, session);
  return session;
}

export function getStoredSession(id: string): StoredSession | null {
  cleanup();
  return store.get(id) || null;
}

export function updateStoredSession(
  id: string,
  updates: Partial<StoredSession>
): StoredSession | null {
  const session = store.get(id);
  if (!session) return null;
  const updated = { ...session, ...updates };
  store.set(id, updated);
  return updated;
}

export function markPaid(id: string): StoredSession | null {
  return updateStoredSession(id, { paidAt: new Date().toISOString() });
}

export function isPaid(id: string): boolean {
  const session = store.get(id);
  return !!session?.paidAt;
}

export function canRegen(id: string): boolean {
  const session = store.get(id);
  if (!session?.paidAt || session.regenUsed) return false;
  const paidDate = new Date(session.paidAt);
  const thirtyDaysLater = new Date(paidDate.getTime() + 30 * 24 * 60 * 60 * 1000);
  return new Date() < thirtyDaysLater;
}
