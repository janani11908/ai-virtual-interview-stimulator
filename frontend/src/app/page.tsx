import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  BarChart3,
  Check,
  ChevronRight,
  ClipboardCheck,
  MessageSquareText,
  Mic2,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MessageSquareText,
    title: "Practice your way",
    description: "Work through HR and technical prompts in a relaxed text or voice practice session.",
  },
  {
    icon: Target,
    title: "Feedback that guides",
    description: "See the concepts your answer covered and what you could make clearer next time.",
  },
  {
    icon: BarChart3,
    title: "Progress you can follow",
    description: "Keep a record of completed sessions and see how your practice is going over time.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative min-h-[720px] overflow-hidden bg-gradient-to-br from-[#f7fbff] via-white to-[#edf4ff]">
        <div className="absolute right-[-8rem] top-12 size-[34rem] rounded-full bg-brand-100/40 blur-3xl" />
        <Navbar />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 lg:min-h-[720px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24 lg:pt-28">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-2 text-xs font-semibold text-brand-800 shadow-sm">
              <Sparkles size={14} /> A little practice can change a lot
            </div>
            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-navy-950 sm:text-6xl xl:text-7xl">
              Practice smarter.<span className="mt-2 block text-brand-700">Interview better.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Build confidence before the big day. Practice HR and technical interviews, get clear feedback, and keep moving forward.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg"><Link href="/register">Get started <ArrowRight size={17} /></Link></Button>
              <Button asChild variant="secondary" size="lg"><Link href="/login">Log in</Link></Button>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
              {["Practice at your pace", "Text or voice sessions", "Private progress history"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-600" />{item}</span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -left-7 top-16 size-20 rounded-3xl bg-sky-200/50 blur-2xl" />
            <div className="absolute -right-4 bottom-12 size-28 rounded-full bg-indigo-200/50 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white bg-white/80 p-4 shadow-[0_35px_90px_-35px_rgba(27,65,123,.32)] backdrop-blur-xl sm:p-6">
              <div className="rounded-[1.4rem] bg-gradient-to-br from-navy-950 to-[#173c75] p-6 text-white sm:p-8">
                <div className="flex items-center justify-between">
                  <div><p className="text-xs font-medium text-blue-100/70">YOUR PRACTICE SPACE</p><p className="mt-1 text-lg font-semibold">One answer at a time</p></div>
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/10"><AudioLines size={21} /></span>
                </div>
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                  <div className="flex items-center justify-between text-xs text-blue-100/65">
                    <span>READY WHEN YOU ARE</span>
                    <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-emerald-400" /> Private session</span>
                  </div>
                  <p className="mt-5 text-xl font-medium leading-8 sm:text-2xl">“Tell me about a challenge you’ve overcome.”</p>
                  <div className="mt-7 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-blue-100/75"><Mic2 size={17} /> Text or voice</div>
                    <span className="grid size-10 place-items-center rounded-full bg-brand-500"><ArrowRight size={17} /></span>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300"><ClipboardCheck size={18} /></span>
                  <div className="flex-1"><p className="text-sm font-semibold">Feedback built around concepts</p><p className="mt-1 text-xs text-blue-100/60">A useful nudge for your next attempt.</p></div>
                  <ChevronRight size={16} className="text-blue-100/50" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[{ icon: UsersRound, title: "HR", sub: "Stories & strengths" }, { icon: ClipboardCheck, title: "Technical", sub: "Concept practice" }, { icon: ShieldCheck, title: "Your pace", sub: "Private sessions" }].map(({ icon: Icon, title, sub }) => (
                  <div key={title} className="rounded-2xl border border-slate-100 bg-white p-3 sm:p-4">
                    <Icon size={17} className="text-brand-700" /><p className="mt-3 text-sm font-bold text-navy-950">{title}</p><p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <a href="#features" aria-label="Scroll to features" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-400 hover:text-brand-700 lg:block"><ArrowDown size={19} /></a>
      </section>

      <section id="features" className="scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">Practice with purpose</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">Make preparation feel more manageable.</h2>
            <p className="mt-4 leading-7 text-slate-500">A focused space to rehearse, reflect, and make your next answer stronger.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                <span className={`grid size-12 place-items-center rounded-2xl ${index === 1 ? "bg-violet-50 text-violet-700" : index === 2 ? "bg-emerald-50 text-emerald-700" : "bg-brand-50 text-brand-700"}`}><Icon size={22} /></span>
                <h3 className="mt-6 text-lg font-semibold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 bg-[#f7f9fc] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">Simple by design</p>
            <h2 className="mt-3 max-w-lg text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">A steady rhythm for getting interview-ready.</h2>
            <p className="mt-4 max-w-lg leading-7 text-slate-500">Choose a topic, shape your response, and learn what to strengthen. No pressure—just a place to practice.</p>
            <Button asChild className="mt-7"><Link href="/register">Start your first session <ArrowRight size={16} /></Link></Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[["01", "Choose", "Pick HR or technical practice and a session style."], ["02", "Practice", "Answer prompts in text or with your voice."], ["03", "Reflect", "Review coverage feedback and keep your history."]].map(([number, title, description]) => (
              <div key={number} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <span className="text-xs font-bold tracking-widest text-brand-700">{number}</span><h3 className="mt-6 font-semibold text-navy-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">Find your focus</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl">Practice for the conversations ahead.</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-7 sm:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm"><UsersRound size={22} /></span><h3 className="mt-6 text-xl font-semibold text-navy-950">HR interviews</h3>
              <p className="mt-2 max-w-md leading-7 text-slate-500">Practice talking about your experience, strengths, goals, and the way you work through challenges.</p>
              <Link href="/register" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900">Explore HR practice <ArrowRight size={16} /></Link>
            </div>
            <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-7 sm:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-indigo-700 shadow-sm"><ClipboardCheck size={22} /></span><h3 className="mt-6 text-xl font-semibold text-navy-950">Technical interviews</h3>
              <p className="mt-2 max-w-md leading-7 text-slate-500">Rehearse explaining programming ideas, data concepts, and how you approach practical problems.</p>
              <Link href="/register" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-900">Explore technical practice <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-navy-950 to-brand-900 px-7 py-12 text-center text-white sm:px-12 sm:py-16">
          <p className="text-sm font-semibold text-blue-200">YOUR NEXT STEP STARTS HERE</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Ready to feel more prepared?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100/70">Start a practice session when you’re ready. Your first step can be a small one.</p>
          <Button asChild size="lg" className="mt-7 bg-white text-brand-800 hover:bg-blue-50"><Link href="/register">Create your free account <ArrowRight size={17} /></Link></Button>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <Link href="/" className="font-bold text-navy-950">Interviewly</Link><p>Practice thoughtfully. Grow with every answer.</p><div className="flex gap-5"><Link href="/login" className="hover:text-brand-700">Log in</Link><Link href="/register" className="hover:text-brand-700">Get started</Link></div>
        </div>
      </footer>
    </main>
  );
}
