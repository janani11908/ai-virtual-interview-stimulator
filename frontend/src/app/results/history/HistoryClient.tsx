"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, History, Search } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getInterviews } from "@/services/interview.service";
import { getUserResults } from "@/services/result.service";
import type { Interview } from "@/types/interview";
import type { InterviewResult } from "@/types/result";
import { formatDate, formatScore } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";
import { PageHeading } from "@/components/ui/PageHeading";

export function HistoryClient() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [results, setResults] = useState<InterviewResult[]>([]);
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const [interviewData, resultData] = await Promise.all([getInterviews(), getUserResults(user.id)]);
      setInterviews(interviewData);
      setResults(resultData);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load interview history.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const rows = useMemo(() => {
    const resultMap = new Map(results.map((result) => [result.interview_id, result]));
    return [...interviews]
      .filter((interview) => category === "all" || interview.category.toLowerCase() === category)
      .filter((interview) => status === "all" || interview.status === status)
      .sort((a, b) => new Date(b.started_at).getTime() - new Date(a.started_at).getTime())
      .map((interview) => ({ interview, result: resultMap.get(interview.id) }));
  }, [category, interviews, results, status]);
  const pageSize = 10;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const visibleRows = rows.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <div>
      <PageHeading eyebrow="Your practice log" title="Interview history" description="Review the sessions and scores returned for your account." />
      {error && <div className="mb-6"><FeedbackMessage message={error} onRetry={() => void load()} /></div>}
      <Card>
        <CardContent className="p-0">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><History size={17} className="text-brand-700" /> Your sessions</div>
            <div className="flex flex-wrap gap-2">
              <label className="sr-only" htmlFor="history-category">Filter by category</label>
              <select id="history-category" value={category} onChange={(event) => { setCategory(event.target.value); setPage(0); }} className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none focus:border-brand-500">
                <option value="all">All categories</option><option value="hr">HR</option><option value="technical">Technical</option>
              </select>
              <label className="sr-only" htmlFor="history-status">Filter by status</label>
              <select id="history-status" value={status} onChange={(event) => { setStatus(event.target.value); setPage(0); }} className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none focus:border-brand-500">
                <option value="all">All statuses</option><option value="completed">Completed</option><option value="in_progress">In progress</option>
              </select>
            </div>
          </div>
          {loading ? (
            <div className="space-y-3 p-5">{[1, 2, 3].map((item) => <div key={item} className="h-16 animate-pulse rounded-xl bg-slate-100" />)}</div>
          ) : rows.length === 0 ? (
            <div className="px-5 py-14 text-center"><CalendarDays size={25} className="mx-auto text-slate-300" /><p className="mt-3 font-semibold text-slate-700">{interviews.length ? "No sessions match these filters" : "No interview sessions yet"}</p><p className="mt-1 text-sm text-slate-500">{interviews.length ? "Change your filters to see more results." : "Start a practice session and it will appear here."}</p><Button asChild className="mt-4" size="sm"><Link href="/interview/setup">Start an interview <ArrowRight size={14} /></Link></Button></div>
          ) : (
            <div className="divide-y divide-slate-100">
              <div className="hidden grid-cols-[1.4fr_1fr_1fr_0.8fr_0.7fr] gap-3 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 md:grid"><span>Interview</span><span>Mode</span><span>Date</span><span>Status</span><span className="text-right">Score</span></div>
              {visibleRows.map(({ interview, result }) => (
                <div key={interview.id} className="grid gap-3 px-5 py-4 md:grid-cols-[1.4fr_1fr_1fr_0.8fr_0.7fr] md:items-center">
                  <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700"><Search size={16} /></span><span className="text-sm font-semibold text-slate-800">{interview.category} interview</span></div>
                  <span className="text-sm capitalize text-slate-500">{interview.interview_mode}</span>
                  <span className="text-sm text-slate-500">{formatDate(interview.started_at)}</span>
                  <span><Badge tone={interview.status === "completed" ? "green" : "amber"}>{interview.status.replaceAll("_", " ")}</Badge></span>
                  <div className="flex items-center justify-between md:justify-end md:gap-3"><span className="text-sm font-semibold text-navy-950">{formatScore(result?.average_score)}</span>{result && <Link href={`/results/${result.id}`} aria-label={`View result for ${interview.category} interview`} className="text-brand-700 hover:text-brand-900"><ArrowRight size={17} /></Link>}</div>
                </div>
              ))}
            </div>
          )}
          {!loading && rows.length > pageSize && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
              <p className="text-xs text-slate-500">Page {page + 1} of {pageCount} · up to 100 most recent sessions loaded</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0}><ArrowLeft size={14} /> Previous</Button>
                <Button size="sm" variant="secondary" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page >= pageCount - 1}>Next <ArrowRight size={14} /></Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      <p className="mt-4 text-xs leading-5 text-slate-400">History uses the backend’s authenticated interview and result endpoints, requesting up to 100 records and paginating those results on this page.</p>
    </div>
  );
}
