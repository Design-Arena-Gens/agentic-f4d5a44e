import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { roleHighlights } from '@/lib/mock-data';
import { ArrowRight, BrainCircuit, LineChart } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 pt-16">
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-primary/90">
              Nurturing Growth Through Data-Driven Guidance
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              AI-powered insights to elevate every learner&apos;s potential.
            </h1>
            <p className="text-lg text-muted-foreground">
              EduBloom empowers institutions, faculty, students, and guardians with holistic analytics, actionable AI guidance, and realtime collaboration.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/login">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/dashboard/admin">Explore Dashboards</Link>
              </Button>
            </div>
            <div className="flex items-center gap-10 pt-10">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-500/20 p-3 text-emerald-300">
                  <BrainCircuit className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Trusted AI Insights</p>
                  <p className="text-lg font-semibold">Explainable & Ethical</p>
                </div>
              </div>
              <div className="hidden h-12 w-px bg-white/10 sm:block" />
              <div className="hidden items-center gap-3 sm:flex">
                <div className="rounded-full bg-sky-500/20 p-3 text-sky-300">
                  <LineChart className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Realtime Performance</p>
                  <p className="text-lg font-semibold">Institution-Ready</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-30 blur-3xl" />
            <div className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-glass">
              <div className="grid grid-cols-2 gap-4 text-sm">
                {roleHighlights.map(highlight => (
                  <div key={highlight.role} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-medium text-primary/80">{highlight.label}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{highlight.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-gradient-to-r from-sky-500 to-purple-500 p-6">
                <p className="text-sm uppercase tracking-[0.4em] text-white/70">AI Success Spotlight</p>
                <p className="mt-3 text-xl font-semibold">86% of high-risk learners improved within 3 weeks</p>
                <p className="mt-2 text-sm text-white/80">Powered by explainable, adaptive interventions.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {["Predictive Analytics", "Holistic Progress", "Guardian Collaboration", "Institutional Governance"].map(feature => (
            <div key={feature} className="glass-card border-white/10 p-6">
              <p className="text-sm font-semibold text-primary/80">{feature}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Actionable dashboards, alerts, and AI guidance to keep every learner thriving.
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
