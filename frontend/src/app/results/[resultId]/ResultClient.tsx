"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, CheckCircle2, ClipboardList, Target } from "lucide-react";
import { FeedbackCard } from "@/components/results/FeedbackCard";
import { ResultsChart } from "@/components/results/ResultsChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";
import { PageHeading } from "@/components/ui/PageHeading";
import { readInterviewSetup } from "@/services/interview.service";
import { getInterview } from "@/services/interview.service";
import { getQuestions } from "@/services/question.service";
import { getResult } from "@/services/result.service";
import type { Interview } from "@/types/interview";
import type { InterviewResult } from "@/types/result";
import { formatDate, formatScore } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export function ResultClient() {
  const params = useParams<{ resultId: string }>();
  const resultId = Number(params.resultId);
  const [result, setResult] = useState<InterviewResult | null>(null);
  const [interview, setInterview] = useState<Interview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState(() => [] as ReturnType<typeof readInterviewSetup>["answers"]);
  const [questionTexts, setQuestionTexts] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    if (!Number.isInteger(resultId) || resultId < 1) {
      setError("This result link is invalid.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const savedResult = await getResult(resultId);
      const interviewData = await getInterview(savedResult.interview_id);
      const questions = await getQuestions(interviewData.category);
      setResult(savedResult);
      setInterview(interviewData);
      setAnswers(readInterviewSetup(savedResult.interview_id).answers);
      setQuestionTexts(Object.fromEntries(questions.map((question) => [question.id, question.question_text])));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load this result.");
    } finally {
      setLoading(false);
    }
  }, [resultId]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  if (loading) return <div className="grid min-h-[50vh] place-items-center text-sm text-slate-500">Loading your result…</div>;
  if (error || !result) return <div className="mx-auto max-w-3xl"><FeedbackMessage message={error ?? "Result not found."} onRetry={() => void load()} /></div>;

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeading
        eyebrow="Interview result"
        title={`${interview?.category ?? "Interview"} practice, complete`}
        description={`Completed ${formatDate(result.created_at)} · ${interview?.interview_mode ?? "Practice"} mode`}
        action={<Button asChild variant="secondary"><Link href="/results/history"><ArrowLeft size={16} /> Back to history</Link></Button>}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="p-5"><div className="flex items-center gap-2 text-sm text-slate-500"><Target size={16} /> Average keyword coverage</div><p className="mt-4 text-4xl font-semibold tracking-tight text-navy-950">{formatScore(result.average_score)}</p><Progress value={result.average_score} className="mt-4" /></CardContent></Card>
        <Card><CardContent className="p-5"><div className="flex items-center gap-2 text-sm text-slate-500"><ClipboardList size={16} /> Questions answered</div><p className="mt-4 text-4xl font-semibold tracking-tight text-navy-950">{answers.length || "—"}</p><p className="mt-2 text-xs leading-5 text-slate-400">{answers.length ? "Answer records cached for this browser session." : "Not included in the backend result response."}</p></CardContent></Card>
        <Card><CardContent className="p-5"><div className="flex items-center gap-2 text-sm text-slate-500"><CalendarDays size={16} /> Coverage points total</div><p className="mt-4 text-4xl font-semibold tracking-tight text-navy-950">{result.total_score}</p><p className="mt-2 text-xs leading-5 text-slate-400">Sum of per-answer coverage scores returned by the backend.</p></CardContent></Card>
      </div>
      <Card className="mt-5 border-brand-100 bg-gradient-to-br from-brand-50/80 to-white">
        <CardContent className="flex gap-4 p-6 sm:p-8">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-800"><CheckCircle2 size={21} /></span>
          <div><p className="text-sm font-bold text-brand-900">Your overall feedback</p><p className="mt-2 leading-7 text-slate-700">{result.summary}</p></div>
        </CardContent>
      </Card>
      <div className="mt-5 max-w-xl"><ResultsChart score={result.average_score} /></div>
      <div className="mt-8">
        <div className="mb-4"><h2 className="text-lg font-semibold text-navy-950">Answer feedback</h2><p className="mt-1 text-sm text-slate-500">Detailed responses are kept in this browser session because the backend result API returns aggregate fields only.</p></div>
        {answers.length ? (
          <div className="space-y-4">{answers.map((answer, index) => <FeedbackCard key={answer.id} evaluation={answer} question={questionTexts[answer.question_id] ?? `Question ${index + 1}`} />)}</div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="font-semibold text-slate-700">Per-answer details are unavailable</p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">The current backend does not expose a completed interview’s answers through its result endpoint. The aggregate score and feedback above are the values returned by the API.</p>
          </div>
        )}
      </div>
    </div>
  );
}
