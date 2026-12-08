"use client";

import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VoiceRecorder, type VoiceRecognitionControl } from "@/components/interview/VoiceRecorder";

export function AnswerInput({
  value,
  onChange,
  onSubmit,
  submitting,
  voice,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  submitting: boolean;
  voice?: {
    transcript: string;
    setTranscript: (value: string) => void;
  } & VoiceRecognitionControl;
}) {
  return (
    <Card>
      <CardHeader className="pb-3"><CardTitle>Your answer</CardTitle><p className="text-sm text-slate-500">Share your thoughts in your own words. You can edit before submitting.</p></CardHeader>
      <CardContent>
        <label htmlFor="candidate-answer" className="sr-only">Type your answer</label>
        <textarea
          id="candidate-answer"
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            voice?.setTranscript(event.target.value);
          }}
          placeholder={voice ? "Your speech transcript appears here. You can edit it before submitting…" : "Write your answer here…"}
          rows={7}
          maxLength={10000}
          className="w-full resize-y rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
        />
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-xs text-slate-400">{value.length}/10,000 characters</p>
          {voice && (
            <VoiceRecorder speech={voice} />
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" onClick={onSubmit} disabled={submitting || !value.trim()}>
            {submitting ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={15} />}
            {submitting ? "Submitting…" : "Submit answer"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
