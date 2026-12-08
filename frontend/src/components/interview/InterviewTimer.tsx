"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

export function InterviewTimer({ startedAt }: { startedAt: string }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const update = () => {
      const start = new Date(startedAt).getTime();
      setSeconds(Number.isNaN(start) ? 0 : Math.max(0, Math.floor((Date.now() - start) / 1000)));
    };
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [startedAt]);

  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");

  return <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-600"><Clock3 size={14} /> {minutes}:{remainder}</span>;
}
