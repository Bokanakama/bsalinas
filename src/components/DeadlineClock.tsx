import { useEffect, useState } from "react";

/** Clock ticks stay inside this leaf, never in the board or its surrounding panel. */
export function DeadlineClock({ deadline }: { deadline: number }) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => { if (document.visibilityState === "visible") setNow(Date.now()); }, 1000);
    const wake = () => setNow(Date.now());
    document.addEventListener("visibilitychange", wake);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", wake); };
  }, [deadline]);
  const seconds = Math.max(0, Math.ceil((deadline - now) / 1000));
  return <span role="timer">{now ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : "—"}</span>;
}