"use client";

import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface VoiceRecognitionControl {
  supported: boolean;
  listening: boolean;
  error: string | null;
  start: () => void;
  stop: () => void;
}

export function VoiceRecorder({ speech }: { speech: VoiceRecognitionControl }) {
  if (!speech.supported) {
    return <span className="text-xs text-amber-700">Speech recognition is not supported in this browser.</span>;
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {speech.error && <span role="alert" className="text-xs text-rose-700">{speech.error}</span>}
      <Button
        type="button"
        size="sm"
        variant={speech.listening ? "danger" : "secondary"}
        onClick={speech.listening ? speech.stop : speech.start}
      >
        {speech.listening ? <MicOff size={15} /> : <Mic size={15} />}
        {speech.listening ? "Stop recording" : "Start recording"}
      </Button>
    </div>
  );
}
