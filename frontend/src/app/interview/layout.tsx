import type { ReactNode } from "react";
import { ProtectedLayout } from "@/components/layout/ProtectedLayout";

export default function InterviewLayout({ children }: { children: ReactNode }) {
  return <ProtectedLayout>{children}</ProtectedLayout>;
}
