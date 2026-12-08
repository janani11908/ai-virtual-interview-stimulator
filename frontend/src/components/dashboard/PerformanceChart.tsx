"use client";

import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { InterviewResult } from "@/types/result";
import { formatDate } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function PerformanceChart({ results }: { results: InterviewResult[] }) {
  const data = useMemo(
    () =>
      [...results]
        .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
        .map((result) => ({
          date: formatDate(result.created_at),
          score: result.average_score,
        })),
    [results],
  );

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between">
        <div><CardTitle>Performance over time</CardTitle><CardDescription className="mt-1">Interview average scores returned by your account history</CardDescription></div>
        <span className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">Scores</span>
      </CardHeader>
      <CardContent className="pt-1">
        {data.length === 0 ? (
          <div className="grid h-[250px] place-items-center rounded-xl bg-slate-50 text-center">
            <div><p className="font-semibold text-slate-700">Your chart will appear here</p><p className="mt-1 text-sm text-slate-500">Complete an interview to see a score.</p></div>
          </div>
        ) : (
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                <defs><linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.18} /><stop offset="95%" stopColor="#2563eb" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <Tooltip formatter={(value) => [`${value}%`, "Average score"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 10px 24px rgb(15 35 70 / 8%)" }} />
                <Area type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={2.5} fill="url(#scoreFill)" dot={{ fill: "#fff", stroke: "#2563eb", strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
