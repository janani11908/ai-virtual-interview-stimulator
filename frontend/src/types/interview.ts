export type InterviewMode = "text" | "voice";
export type InterviewStatus = "in_progress" | "completed" | string;

export interface Interview {
  id: number;
  user_id: number;
  category: string;
  interview_mode: InterviewMode;
  started_at: string;
  completed_at: string | null;
  status: InterviewStatus;
}

export interface AnswerSubmission {
  question_id: number;
  answer_text: string;
}

export interface AnswerEvaluation {
  id: number;
  interview_id: number;
  question_id: number;
  answer_text: string;
  matched_keywords: string[];
  missing_keywords: string[];
  keyword_coverage_score: number;
  similarity_score: number | null;
  feedback: string;
  created_at: string;
}

export interface InterviewSetupState {
  questionIds: number[];
  answers: AnswerEvaluation[];
}
