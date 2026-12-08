import { ANSWER_CACHE_PREFIX, QUESTION_CACHE_PREFIX } from "@/lib/constants";
import { apiRequest } from "@/services/api";
import type {
  AnswerEvaluation,
  AnswerSubmission,
  Interview,
  InterviewMode,
  InterviewSetupState,
} from "@/types/interview";
import type { InterviewResult } from "@/types/result";

export interface StartInterviewPayload {
  category: string;
  interview_mode: InterviewMode;
}

export function startInterview(payload: StartInterviewPayload) {
  return apiRequest<Interview>("/api/interviews/start", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getInterview(interviewId: number) {
  return apiRequest<Interview>(`/api/interviews/${interviewId}`);
}

export function getInterviews(skip = 0, limit = 100) {
  const params = new URLSearchParams({ skip: String(skip), limit: String(limit) });
  return apiRequest<Interview[]>(`/api/interviews?${params}`);
}

export function submitAnswer(interviewId: number, payload: AnswerSubmission) {
  return apiRequest<AnswerEvaluation>(`/api/interviews/${interviewId}/answer`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function completeInterview(interviewId: number) {
  return apiRequest<InterviewResult>(`/api/interviews/${interviewId}/complete`, {
    method: "POST",
  });
}

export function saveInterviewSetup(interviewId: number, state: InterviewSetupState) {
  if (typeof window !== "undefined") {
    window.sessionStorage.setItem(
      `${QUESTION_CACHE_PREFIX}${interviewId}`,
      JSON.stringify(state.questionIds),
    );
    window.sessionStorage.setItem(
      `${ANSWER_CACHE_PREFIX}${interviewId}`,
      JSON.stringify(state.answers),
    );
  }
}

export function readInterviewSetup(interviewId: number): InterviewSetupState {
  if (typeof window === "undefined") return { questionIds: [], answers: [] };
  try {
    const questionIds = JSON.parse(
      window.sessionStorage.getItem(`${QUESTION_CACHE_PREFIX}${interviewId}`) ?? "[]",
    ) as unknown;
    const answers = JSON.parse(
      window.sessionStorage.getItem(`${ANSWER_CACHE_PREFIX}${interviewId}`) ?? "[]",
    ) as unknown;
    return {
      questionIds: Array.isArray(questionIds)
        ? questionIds.filter((id): id is number => Number.isInteger(id))
        : [],
      answers: Array.isArray(answers) ? (answers as AnswerEvaluation[]) : [],
    };
  } catch {
    return { questionIds: [], answers: [] };
  }
}
