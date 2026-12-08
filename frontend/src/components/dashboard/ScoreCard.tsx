import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ScoreCard({
  label,
  value,
  caption,
  icon: Icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  caption: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "violet" | "amber";
}) {
  const tones = {
    blue: "bg-brand-50 text-brand-700",
    green: "bg-emerald-50 text-emerald-700",
    violet: "bg-violet-50 text-violet-700",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-navy-950">{value}</p>
          </div>
          <span className={`grid size-11 place-items-center rounded-2xl ${tones[tone]}`}><Icon size={20} /></span>
        </div>
        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
          {label.toLowerCase().includes("score") ? <ArrowUpRight size={14} className="text-emerald-600" /> : <Minus size={13} />}
          {caption}
        </div>
      </CardContent>
    </Card>
  );
}
