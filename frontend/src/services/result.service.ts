import { apiRequest } from "@/services/api";
import type { InterviewResult } from "@/types/result";

export function getResult(resultId: number) {
  return apiRequest<InterviewResult>(`/api/results/${resultId}`);
}

export function getUserResults(userId: number, skip = 0, limit = 100) {
  const params = new URLSearchParams({ skip: String(skip), limit: String(limit) });
  return apiRequest<InterviewResult[]>(`/api/results/user/${userId}?${params}`);
}
