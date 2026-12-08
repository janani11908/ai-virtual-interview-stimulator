"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ResultsChart({ score }: { score: number }) {
  const boundedScore = Math.max(0, Math.min(100, score));
  const data = [
    { name: "Keyword coverage", value: boundedScore, color: "#2563eb" },
    { name: "Remaining", value: 100 - boundedScore, color: "#e8eef7" },
  ];

  return (
    <Card>
      <CardHeader><CardTitle>Coverage at a glance</CardTitle><p className="text-sm text-slate-500">The average keyword coverage score returned by the backend.</p></CardHeader>
      <CardContent>
        <div className="relative mx-auto h-[220px] w-full max-w-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={68} outerRadius={88} startAngle={90} endAngle={-270} paddingAngle={1} stroke="none">
                {data.map((item) => <Cell key={item.name} fill={item.color} />)}
              </Pie>
              <Tooltip formatter={(value) => [`${Math.round(Number(value))}%`, "Coverage"]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-semibold tracking-tight text-navy-950">{Math.round(boundedScore)}%</span>
            <span className="mt-1 text-xs font-medium text-slate-400">average coverage</span>
          </div>
        </div>
        <div className="flex justify-center gap-5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-2"><i className="size-2 rounded-full bg-brand-600" />Covered concepts</span>
          <span className="inline-flex items-center gap-2"><i className="size-2 rounded-full bg-slate-200" />Remaining</span>
        </div>
      </CardContent>
    </Card>
  );
}
