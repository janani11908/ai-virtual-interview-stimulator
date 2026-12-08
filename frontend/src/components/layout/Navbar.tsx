import Link from "next/link";
import { ArrowRight, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-navy-950">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-700 text-white">
            <BrainCircuit size={22} />
          </span>
          <span className="text-lg font-bold tracking-tight">Interviewly</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#features" className="transition hover:text-brand-700">Features</a>
          <a href="#how-it-works" className="transition hover:text-brand-700">How it works</a>
          <a href="#categories" className="transition hover:text-brand-700">Categories</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/register">Get started <ArrowRight size={15} /></Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
