"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters.").max(100),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(8, "Use at least 8 characters.").max(128),
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { login, register } = useAuth();
  const [visible, setVisible] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  async function submitLogin(values: LoginValues) {
    setSubmitError(null);
    try {
      await login(values);
      router.replace("/dashboard");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not log in. Try again.");
    }
  }

  async function submitRegister(values: RegisterValues) {
    setSubmitError(null);
    try {
      await register({ name: values.name.trim(), email: values.email, password: values.password });
      router.replace("/dashboard");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not create your account. Try again.");
    }
  }

  const formState = isRegister ? registerForm.formState : loginForm.formState;
  const errors = formState.errors;

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(440px,0.82fr)]">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-navy-950 via-[#122a52] to-brand-900 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-36 top-24 size-[28rem] rounded-full border border-white/10" />
        <div className="absolute -right-16 top-44 size-[20rem] rounded-full border border-white/10" />
        <Link href="/" className="relative flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-white/10"><LockKeyhole size={19} /></span>
          <span className="text-lg font-bold">Interviewly</span>
        </Link>
        <div className="relative max-w-lg py-16">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-100">
            <span className="size-1.5 rounded-full bg-emerald-400" /> YOUR PRACTICE SPACE
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Confidence comes from showing up.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-blue-100/75">
            Make space to practice, reflect on feedback, and get ready for the opportunities ahead.
          </p>
          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {["A", "J", "M"].map((letter, index) => (
                <span key={letter} className={cn("grid size-9 place-items-center rounded-full border-2 border-[#14284c] text-xs font-bold text-white", index === 1 ? "bg-indigo-400" : index === 2 ? "bg-emerald-500" : "bg-sky-500")}>{letter}</span>
              ))}
            </div>
            <p className="text-sm text-blue-100/80">A calmer way to prepare for what’s next</p>
          </div>
        </div>
        <p className="relative text-xs text-blue-100/50">Practice at your pace. Your progress stays yours.</p>
      </section>

      <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-10">
        <div className="w-full max-w-[420px]">
          <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-brand-700 lg:hidden">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-brand-700">{isRegister ? "Create your account" : "Welcome back"}</p>
            <h2 className="text-3xl font-semibold tracking-tight text-navy-950">
              {isRegister ? "Start practicing" : "Sign in to Interviewly"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {isRegister ? "Set up your space and make your next interview count." : "Pick up where you left off and keep building confidence."}
            </p>
          </div>
          <form
            noValidate
            onSubmit={isRegister ? registerForm.handleSubmit(submitRegister) : loginForm.handleSubmit(submitLogin)}
            className="space-y-4"
          >
            {isRegister && (
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-slate-700">Full name</span>
                <span className="relative block">
                  <UserRound size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input {...registerForm.register("name")} autoComplete="name" placeholder="Alex Morgan" className="pl-10" />
                </span>
                {registerForm.formState.errors.name && <span className="text-xs text-rose-600">{registerForm.formState.errors.name.message}</span>}
              </label>
            )}
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-slate-700">Email address</span>
              <span className="relative block">
                <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  {...(isRegister ? registerForm.register("email") : loginForm.register("email"))}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="pl-10"
                />
              </span>
              {errors.email && <span className="text-xs text-rose-600">{errors.email.message}</span>}
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-slate-700">Password</span>
              <span className="relative block">
                <LockKeyhole size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  {...(isRegister ? registerForm.register("password") : loginForm.register("password"))}
                  type={visible ? "text" : "password"}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  placeholder={isRegister ? "At least 8 characters" : "Enter your password"}
                  className="pl-10 pr-11"
                />
                <button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                  {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
              {errors.password && <span className="text-xs text-rose-600">{errors.password.message}</span>}
            </label>
            {isRegister && (
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-slate-700">Confirm password</span>
                <Input
                  {...registerForm.register("confirmPassword")}
                  type={visible ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                />
                {registerForm.formState.errors.confirmPassword && <span className="text-xs text-rose-600">{registerForm.formState.errors.confirmPassword.message}</span>}
              </label>
            )}
            {submitError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-700">{submitError}</p>}
            <Button className="mt-2 w-full" size="lg" type="submit" disabled={formState.isSubmitting}>
              {formState.isSubmitting ? <LoaderCircle size={17} className="animate-spin" /> : null}
              {isRegister ? "Create account" : "Sign in"}
              {!formState.isSubmitting && <ArrowRight size={17} />}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            {isRegister ? "Already have an account?" : "New to Interviewly?"}{" "}
            <Link href={isRegister ? "/login" : "/register"} className="font-semibold text-brand-700 hover:text-brand-900">
              {isRegister ? "Log in" : "Create an account"}
            </Link>
          </p>
          <p className="mt-10 text-center text-xs leading-5 text-slate-400">
            Your account is protected with secure password hashing and expiring sign-in sessions.
          </p>
        </div>
      </section>
    </div>
  );
}
