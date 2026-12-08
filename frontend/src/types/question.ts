export interface Question {
  id: number;
  category: string;
  question_text: string;
  expected_keywords: string[] | Record<string, unknown>;
  difficulty: string;
  created_at: string;
}
