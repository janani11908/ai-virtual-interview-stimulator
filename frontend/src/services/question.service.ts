import { apiRequest } from "@/services/api";
import type { Question } from "@/types/question";

export function getQuestions(category?: string) {
  const path = category
    ? `/api/questions/category/${encodeURIComponent(category)}`
    : "/api/questions";
  return apiRequest<Question[]>(path);
}
