import { CircleHelp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function QuestionCard({
  question,
  index,
  total,
}: {
  question: string;
  index: number;
  total: number;
}) {
  const progress = total ? ((index + 1) / total) * 100 : 0;
  return (
    <Card className="overflow-hidden">
      <div className="h-1 bg-slate-100"><div className="h-full bg-brand-600 transition-all" style={{ width: `${progress}%` }} /></div>
      <CardContent className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-700"><CircleHelp size={15} /> Question {index + 1} of {total}</div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">Take your time</span>
        </div>
        <h2 className="mt-6 max-w-3xl text-2xl font-semibold leading-9 tracking-tight text-navy-950 sm:text-3xl">{question}</h2>
        <div className="mt-7"><Progress value={progress} /><p className="mt-2 text-right text-xs text-slate-400">{Math.round(progress)}% through this set</p></div>
      </CardContent>
    </Card>
  );
}
