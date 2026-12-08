import { Check, Lightbulb } from "lucide-react";
import type { AnswerEvaluation } from "@/types/interview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function FeedbackCard({
  evaluation,
  question,
}: {
  evaluation: AnswerEvaluation;
  question?: string;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div><CardTitle>{question || `Question ${evaluation.question_id}`}</CardTitle><p className="mt-1 text-xs text-slate-400">{evaluation.feedback}</p></div>
        <span className="shrink-0 rounded-xl bg-brand-50 px-3 py-2 text-sm font-bold text-brand-800">{Math.round(evaluation.keyword_coverage_score)}%</span>
      </CardHeader>
      <CardContent className="space-y-5">
        <Progress value={evaluation.keyword_coverage_score} />
        {evaluation.answer_text && <blockquote className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">“{evaluation.answer_text}”</blockquote>}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700"><Check size={14} /> Concepts covered</p>
            <div className="flex flex-wrap gap-1.5">
              {evaluation.matched_keywords.length ? evaluation.matched_keywords.map((keyword) => <span key={keyword} className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">{keyword}</span>) : <span className="text-xs text-slate-400">No expected concepts matched.</span>}
            </div>
          </div>
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700"><Lightbulb size={14} /> Concepts to revisit</p>
            <div className="flex flex-wrap gap-1.5">
              {evaluation.missing_keywords.length ? evaluation.missing_keywords.map((keyword) => <span key={keyword} className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">{keyword}</span>) : <span className="text-xs text-slate-400">No missing concepts reported.</span>}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
