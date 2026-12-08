"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpenCheck, Check, LoaderCircle, Mic2, MessageSquareText, Sparkles } from "lucide-react";
import { INTERVIEW_CATEGORIES, INTERVIEW_DIFFICULTIES } from "@/lib/constants";
import { getQuestions } from "@/services/question.service";
import { saveInterviewSetup, startInterview } from "@/services/interview.service";
import type { InterviewMode } from "@/types/interview";
import type { Question } from "@/types/question";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";
import { PageHeading } from "@/components/ui/PageHeading";

export function InterviewSetupClient() {
  const router = useRouter();
  const [category, setCategory] = useState<string>(INTERVIEW_CATEGORIES[0]);
  const [mode, setMode] = useState<InterviewMode>("text");
  const [difficulty, setDifficulty] = useState<string>("any");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadQuestions = useCallback(async () => {
    setLoadingQuestions(true);
    setError(null);
    try {
      setQuestions(await getQuestions(category));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load interview questions.");
    } finally {
      setLoadingQuestions(false);
    }
  }, [category]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadQuestions(), 0);
    return () => window.clearTimeout(timer);
  }, [loadQuestions]);

  const availableQuestions = questions.filter(
    (question) => difficulty === "any" || question.difficulty.toLowerCase() === difficulty,
  );

  async function begin() {
    if (!availableQuestions.length) return;
    setStarting(true);
    setError(null);
    try {
      const interview = await startInterview({ category, interview_mode: mode });
      saveInterviewSetup(interview.id, {
        questionIds: availableQuestions.map((question) => question.id),
        answers: [],
      });
      router.push(`/interview/${mode}/${interview.id}`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not start your interview.");
      setStarting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeading eyebrow="Set yourself up" title="Build your practice session" description="Choose a category and format. Your available questions come directly from the interview API." />
      {error && <div className="mb-6"><FeedbackMessage message={error} onRetry={() => void loadQuestions()} /></div>}

      <div className="grid gap-5 lg:grid-cols-[1fr_0.68fr]">
        <div className="space-y-5">
          <Card>
            <CardContent className="p-6 sm:p-7">
              <div className="flex items-start gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 font-bold text-brand-700">01</span><div><h2 className="text-base font-semibold text-navy-950">Choose your focus</h2><p className="mt-1 text-sm text-slate-500">Which kind of conversation would you like to practice?</p></div></div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {INTERVIEW_CATEGORIES.map((item) => (
                  <button type="button" key={item} onClick={() => setCategory(item)} className={`rounded-2xl border p-4 text-left transition ${category === item ? "border-brand-300 bg-brand-50/70 ring-2 ring-brand-100" : "border-slate-200 hover:border-slate-300"}`}>
                    <span className="flex items-center justify-between">
                      <span className="flex items-center gap-3">
                        <span className={`grid size-10 place-items-center rounded-xl ${item === "HR" ? "bg-white text-brand-700" : "bg-white text-indigo-700"}`}>{item === "HR" ? <Sparkles size={18} /> : <BookOpenCheck size={18} />}</span>
                        <span><span className="block text-sm font-semibold text-slate-800">{item} interview</span><span className="mt-1 block text-xs text-slate-500">{item === "HR" ? "Experience and communication" : "Concepts and technical basics"}</span></span>
                      </span>
                      {category === item && <span className="grid size-5 place-items-center rounded-full bg-brand-700 text-white"><Check size={13} /></span>}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 sm:p-7">
              <div className="flex items-start gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 font-bold text-brand-700">02</span><div><h2 className="text-base font-semibold text-navy-950">Pick your session style</h2><p className="mt-1 text-sm text-slate-500">Both formats submit your answer text to the same backend evaluation.</p></div></div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {([{ value: "text", title: "Text interview", text: "Write thoughtful responses at your own pace.", icon: MessageSquareText }, { value: "voice", title: "Voice interview", text: "Speak naturally with browser transcription.", icon: Mic2 }] as const).map(({ value, title, text, icon: Icon }) => (
                  <button type="button" key={value} onClick={() => setMode(value)} className={`rounded-2xl border p-4 text-left transition ${mode === value ? "border-brand-300 bg-brand-50/70 ring-2 ring-brand-100" : "border-slate-200 hover:border-slate-300"}`}>
                    <span className="flex items-center justify-between"><span className={`grid size-10 place-items-center rounded-xl ${mode === value ? "bg-white text-brand-700" : "bg-slate-50 text-slate-500"}`}><Icon size={18} /></span>{mode === value && <span className="grid size-5 place-items-center rounded-full bg-brand-700 text-white"><Check size={13} /></span>}</span>
                    <span className="mt-4 block text-sm font-semibold text-slate-800">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{text}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 font-bold text-brand-700">03</span><div><h2 className="text-base font-semibold text-navy-950">Set a difficulty</h2><p className="mt-1 text-sm text-slate-500">Difficulty filters the questions available from the API.</p></div></div>
              <label htmlFor="difficulty" className="mt-5 block text-sm font-semibold text-slate-700">Question difficulty</label>
              <select id="difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100">
                <option value="any">Any difficulty</option>
                {INTERVIEW_DIFFICULTIES.map((value) => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}
              </select>
              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                {loadingQuestions ? <p className="text-sm text-slate-500">Loading available questions…</p> : (
                  <><p className="text-2xl font-semibold text-navy-950">{availableQuestions.length}</p><p className="mt-1 text-xs text-slate-500">{availableQuestions.length === 1 ? "question available" : "questions available"} in this set</p></>
                )}
              </div>
              {!loadingQuestions && questions.length > 0 && availableQuestions.length === 0 && <p className="mt-3 text-xs leading-5 text-amber-700">The backend has no {difficulty} questions in this category. Try another difficulty.</p>}
              <Button className="mt-5 w-full" size="lg" onClick={() => void begin()} disabled={starting || loadingQuestions || !availableQuestions.length}>
                {starting ? <LoaderCircle size={17} className="animate-spin" /> : <ArrowRight size={17} />}
                {starting ? "Starting…" : "Start interview"}
              </Button>
            </CardContent>
          </Card>
          <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-5 text-sm leading-6 text-brand-900">
            <p className="font-semibold">A note about feedback</p>
            <p className="mt-1 text-brand-800/80">Scores use backend keyword coverage. They’re a practice guide—not a measure of your overall ability or correctness.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
