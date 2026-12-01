import { useCallback, useEffect, useRef, useState } from "react";
import { sendAction } from "@/lib/room";

/** Lock synchronously, including the gap between transport acceptance and a board update. */
export function usePlayerAction(code: string, playerId: string, revision: string | null | undefined) {
  const busy = useRef(false);
  const submitted = useRef(new Set<string>());
  const retries = useRef(new Map<string, string>());
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => { submitted.current.clear(); }, [revision, code, playerId]);
  useEffect(() => { retries.current.clear(); }, [code, playerId]);
  const act = useCallback(async (type: string, payload: Record<string, unknown> = {}) => {
    const key = JSON.stringify([type, payload]);
    if (busy.current || submitted.current.has(key)) return false;
    busy.current = true;
    submitted.current.add(key);
    const id = retries.current.get(key) ?? crypto.randomUUID();
    retries.current.set(key, id);
    setPending(true); setFailed(false);
    try {
      const ok = await sendAction(code, playerId, type, payload, id);
      if (ok) retries.current.delete(key);
      if (!ok || type === "react") submitted.current.delete(key);
      setFailed(!ok);
      return ok;
    } catch {
      submitted.current.delete(key); setFailed(true); return false;
    } finally {
      busy.current = false; setPending(false);
    }
  }, [code, playerId]);
  return { act, pending, failed };
}