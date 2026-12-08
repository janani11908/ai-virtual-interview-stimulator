"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Award, CalendarDays, CheckCircle2, Clock3, Plus, Target } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getInterviews } from "@/services/interview.service";
import { getUserResults } from "@/services/result.service";
import type { Interview } from "@/types/interview";
import type { InterviewResult } from "@/types/result";
import { formatDate, formatScore } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";
import { PageHeading } from "@/components/ui/PageHeading";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { ScoreCard } from "@/components/dashboard/ScoreCard";

export function DashboardClient() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [results, setResults] = useState<InterviewResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const [interviewData, resultData] = await Promise.all([
        getInterviews(),
        getUserResults(user.id),
      ]);
      setInterviews(interviewData);
      setResults(resultData);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load your dashboard.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const resultByInterview = new Map(results.map((result) => [result.interview_id, result]));
  const completed = interviews.filter((interview) => interview.status === "completed");
  const average = results.length
    ? results.reduce((sum, result) => sum + result.average_score, 0) / results.length
    : null;
  const recent = [...interviews].sort((a, b) => new Date(b.started_at).getTime() - new Date(a.started_at).getTime()).slice(0, 5);
  const latestResult = [...results].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

  return (
    <div>
      <PageHeading
        eyebrow="Your workspace"
        title={`Good to see you, ${user?.name.split(" ")[0] ?? "there"}`}
        description="A little practice today can make tomorrow feel easier."
        action={<Button asChild><Link href="/interview/setup"><Plus size={17} /> New interview</Link></Button>}
      />

      {error && <div className="mb-6"><FeedbackMessage message={error} onRetry={() => void load()} /></div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ScoreCard label="Recent interviews" value={loading ? "…" : String(interviews.length)} caption="Sessions returned by history" icon={CalendarDays} tone="blue" />
        <ScoreCard label="Average score" value={loading ? "…" : average === null ? "—" : formatScore(average)} caption={results.length ? `Across ${results.length} saved result${results.length === 1 ? "" : "s"}` : "Complete an interview to start"} icon={Target} tone="violet" />
        <ScoreCard label="Completed" value={loading ? "…" : String(completed.length)} caption="Finished practice sessions" icon={CheckCircle2} tone="green" />
        <ScoreCard label="Latest score" value={loading ? "…" : formatScore(latestResult?.average_score)} caption={latestResult ? formatDate(latestResult.created_at) : "No results yet"} icon={Award} tone="amber" />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.45fr_0.85fr]">
        <PerformanceChart results={results} />
        <Card>
          <CardHeader><CardTitle>Ready for a quick practice?</CardTitle><p className="text-sm leading-6 text-slate-500">Choose the format that feels right today. You can answer in text or use your browser’s voice recognition.</p></CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link href="/interview/setup?mode=text" className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-brand-200 hover:bg-brand-50/50">
                <div><p className="text-sm font-semibold text-slate-800">Text interview</p><p className="mt-1 text-xs text-slate-500">Think, type, and review.</p></div><ArrowRight size={17} className="text-brand-700" />
              </Link>
              <Link href="/interview/setup?mode=voice" className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-brand-200 hover:bg-brand-50/50">
                <div><p className="text-sm font-semibold text-slate-800">Voice interview</p><p className="mt-1 text-xs text-slate-500">Practice speaking out loud.</p></div><ArrowRight size={17} className="text-brand-700" />
              </Link>
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs leading-5 text-slate-400"><Clock3 size={14} /> Your score and feedback are based on the configured backend evaluation.</div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="flex-row items-center justify-between">
          <div><CardTitle>Recent interviews</CardTitle><p className="mt-1 text-sm text-slate-500">Your latest sessions from the backend history.</p></div>
          <Button asChild variant="ghost" size="sm"><Link href="/results/history">View history <ArrowRight size={15} /></Link></Button>
        </CardHeader>
        <CardContent className="pt-0">
          {loading ? (
            <div className="space-y-3">{[1, 2, 3].map((item) => <div key={item} className="h-14 animate-pulse rounded-xl bg-slate-100" />)}</div>
          ) : recent.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-5 py-10 text-center">
              <p className="font-semibold text-slate-700">No interviews yet</p><p className="mt-1 text-sm text-slate-500">Your first practice session will show up here.</p>
              <Button asChild size="sm" className="mt-4"><Link href="/interview/setup">Start an interview</Link></Button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recent.map((interview) => {
                const result = resultByInterview.get(interview.id);
                return (
                  <div key={interview.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-1">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Target size={18} /></span>
                      <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{interview.category} interview</p><p className="mt-1 text-xs text-slate-500">{formatDate(interview.started_at)} · {interview.interview_mode}</p></div>
                    </div>
                    <div className="flex items-center gap-3">
                      {result && <span className="text-sm font-semibold text-navy-950">{formatScore(result.average_score)}</span>}
                      <Badge tone={interview.status === "completed" ? "green" : "amber"}>{interview.status.replaceAll("_", " ")}</Badge>
                      {result && <Button asChild size="sm" variant="ghost"><Link href={`/results/${result.id}`}>View result</Link></Button>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
