"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Mail, ShieldCheck, UserRound } from "lucide-react";
import { ProtectedLayout } from "@/components/layout/ProtectedLayout";
import { ScoreCard } from "@/components/dashboard/ScoreCard";
import { useAuth } from "@/hooks/useAuth";
import { getInterviews } from "@/services/interview.service";
import { getUserResults } from "@/services/result.service";
import type { Interview } from "@/types/interview";
import type { InterviewResult } from "@/types/result";
import { formatDate, formatScore } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeading } from "@/components/ui/PageHeading";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";

function ProfileContent() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [results, setResults] = useState<InterviewResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    Promise.all([getInterviews(), getUserResults(user.id)])
      .then(([interviewData, resultData]) => {
        setInterviews(interviewData);
        setResults(resultData);
      })
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : "Could not load profile statistics."));
  }, [user]);

  const average = results.length ? results.reduce((sum, item) => sum + item.average_score, 0) / results.length : null;

  return (
    <div>
      <PageHeading eyebrow="Account" title="Your profile" description="Your account details and practice summary." />
      {error && <div className="mb-6"><FeedbackMessage message={error} /></div>}
      <Card>
        <CardHeader><CardTitle>Personal information</CardTitle><p className="text-sm text-slate-500">Details returned by your authenticated profile endpoint.</p></CardHeader>
        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"><span className="grid size-10 place-items-center rounded-xl bg-white text-brand-700"><UserRound size={18} /></span><div><p className="text-xs text-slate-400">Full name</p><p className="mt-1 text-sm font-semibold text-slate-800">{user?.name}</p></div></div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"><span className="grid size-10 place-items-center rounded-xl bg-white text-brand-700"><Mail size={18} /></span><div><p className="text-xs text-slate-400">Email address</p><p className="mt-1 break-all text-sm font-semibold text-slate-800">{user?.email}</p></div></div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"><span className="grid size-10 place-items-center rounded-xl bg-white text-brand-700"><CalendarDays size={18} /></span><div><p className="text-xs text-slate-400">Member since</p><p className="mt-1 text-sm font-semibold text-slate-800">{formatDate(user?.created_at)}</p></div></div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"><span className="grid size-10 place-items-center rounded-xl bg-white text-emerald-700"><ShieldCheck size={18} /></span><div><p className="text-xs text-slate-400">Account status</p><p className="mt-1 text-sm font-semibold text-slate-800">Authenticated</p></div></div>
          </div>
        </CardContent>
      </Card>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <ScoreCard label="Total interviews" value={String(interviews.length)} caption="From your account history" icon={CalendarDays} />
        <ScoreCard label="Completed interviews" value={String(interviews.filter((item) => item.status === "completed").length)} caption="Saved sessions" icon={UserRound} tone="green" />
        <ScoreCard label="Average score" value={formatScore(average)} caption={`${results.length} saved result${results.length === 1 ? "" : "s"}`} icon={ShieldCheck} tone="violet" />
      </div>
      <p className="mt-5 text-xs leading-5 text-slate-400">The backend profile API does not expose password or credential data to this page.</p>
    </div>
  );
}

export function ProfileClient() {
  return <ProtectedLayout><ProfileContent /></ProtectedLayout>;
}
