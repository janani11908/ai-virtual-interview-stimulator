"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, LoaderCircle, Volume2 } from "lucide-react";
import { AnswerInput } from "@/components/interview/AnswerInput";
import { InterviewTimer } from "@/components/interview/InterviewTimer";
import { QuestionCard } from "@/components/interview/QuestionCard";
import { FeedbackCard } from "@/components/results/FeedbackCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";
import { PageHeading } from "@/components/ui/PageHeading";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { readInterviewSetup, saveInterviewSetup, submitAnswer, getInterview, completeInterview } from "@/services/interview.service";
import { getQuestions } from "@/services/question.service";
import type { AnswerEvaluation, Interview } from "@/types/interview";
import type { Question } from "@/types/question";

export function InterviewRoom({ mode }: { mode: "text" | "voice" }) {
  const params = useParams<{ interviewId: string }>();
  const router = useRouter();
  const interviewId = Number(params.interviewId);
  const [interview, setInterview] = useState<Interview | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<AnswerEvaluation[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!Number.isInteger(interviewId) || interviewId < 1) {
      setError("This interview link is invalid.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const record = await getInterview(interviewId);
      setInterview(record);
      const allQuestions = await getQuestions(record.category);
      const saved = readInterviewSetup(interviewId);
      const chosenQuestions = saved.questionIds.length
        ? saved.questionIds
            .map((id) => allQuestions.find((question) => question.id === id))
            .filter((question): question is Question => Boolean(question))
        : allQuestions;
      if (!chosenQuestions.length) {
        setError("The backend returned no questions for this interview category.");
      }
      setQuestions(chosenQuestions);
      setAnswers(saved.answers);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load this interview.");
    } finally {
      setLoading(false);
    }
  }, [interviewId]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const question = questions[currentIndex];
  const currentAnswer = useMemo(
    () => answers.find((item) => item.question_id === question?.id),
    [answers, question?.id],
  );
  const questionId = question?.id;
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const answerText = question
    ? drafts[question.id] ?? currentAnswer?.answer_text ?? ""
    : "";
  const updateTranscript = useCallback(
    (value: string) => {
      if (questionId !== undefined) {
        setDrafts((existing) => ({ ...existing, [questionId]: value }));
      }
    },
    [questionId],
  );
  const voice = useSpeechRecognition(updateTranscript);

  const saveState = useCallback((nextAnswers: AnswerEvaluation[]) => {
    setAnswers(nextAnswers);
    saveInterviewSetup(interviewId, {
      questionIds: questions.map((item) => item.id),
      answers: nextAnswers,
    });
  }, [interviewId, questions]);

  async function handleSubmit() {
    if (!question || !answerText.trim() || currentAnswer) return;
    setSubmitting(true);
    setError(null);
    try {
      const evaluation = await submitAnswer(interviewId, {
        question_id: question.id,
        answer_text: answerText.trim(),
      });
      saveState([...answers, evaluation]);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : "Could not submit this answer.";
      setError(
        message.toLowerCase().includes("already")
          ? "This question already has an answer. The current backend does not provide an endpoint to recover answers after this browser session is cleared."
          : message,
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleComplete() {
    if (answers.length === 0) {
      setError("Submit at least one answer before completing this interview.");
      return;
    }
    setCompleting(true);
    setError(null);
    try {
      const result = await completeInterview(interviewId);
      router.push(`/results/${result.id}`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not complete the interview.");
      setCompleting(false);
    }
  }

  function readQuestionAloud() {
    if (!question || !("speechSynthesis" in window)) {
      setError("Speech synthesis is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(question.question_text));
  }

  if (loading) {
    return <div className="grid min-h-[50vh] place-items-center text-sm text-slate-500"><span className="flex items-center gap-3"><LoaderCircle className="animate-spin" size={18} /> Loading your interview…</span></div>;
  }

  if (error && !question) {
    return <div className="mx-auto max-w-3xl"><FeedbackMessage message={error} onRetry={() => void load()} /></div>;
  }

  if (!interview || !question) {
    return <div className="mx-auto max-w-3xl"><FeedbackMessage message="This interview has no available questions." onRetry={() => void load()} /></div>;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeading
        eyebrow={`${interview.category} · ${mode} interview`}
        title="Your practice session"
        description="Take a breath, think through your response, and submit when it feels ready."
        action={<InterviewTimer startedAt={interview.started_at} />}
      />
      {error && <div className="mb-5"><FeedbackMessage message={error} /></div>}
      {interview.status === "completed" && <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">This interview has already been completed. You can review your saved result from history.</div>}

      <div className="space-y-5">
        <QuestionCard question={question.question_text} index={currentIndex} total={questions.length} />
        {mode === "voice" && (
          <Card className="border-brand-100 bg-brand-50/50">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div><p className="text-sm font-semibold text-brand-900">Voice practice</p><p className="mt-1 text-xs text-brand-800/70">Speech recognition runs in your browser. Review and edit the transcription before submitting.</p></div>
              <Button variant="secondary" size="sm" onClick={readQuestionAloud}><Volume2 size={15} /> Read question</Button>
            </CardContent>
          </Card>
        )}
        {currentAnswer ? (
          <FeedbackCard evaluation={currentAnswer} />
        ) : (
          <AnswerInput
            value={answerText}
            onChange={updateTranscript}
            onSubmit={() => void handleSubmit()}
            submitting={submitting || interview.status === "completed"}
            voice={mode === "voice" ? voice : undefined}
          />
        )}

        <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
          <Button variant="secondary" onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))} disabled={currentIndex === 0}>
            <ArrowLeft size={16} /> Previous
          </Button>
          <div className="flex flex-wrap justify-end gap-3">
            {currentIndex < questions.length - 1 && <Button variant="secondary" onClick={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))}>Next question <ArrowRight size={16} /></Button>}
            <Button onClick={() => void handleComplete()} disabled={completing || interview.status === "completed" || answers.length === 0} variant="dark">
              {completing ? <LoaderCircle size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
              {completing ? "Completing…" : "Complete interview"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
