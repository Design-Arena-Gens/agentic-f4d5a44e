'use client';

import { ResponsiveContainer, RadialBarChart, RadialBar, Legend, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { ChartWrapper } from '@/components/dashboard/chart-wrapper';
import { StatCard } from '@/components/dashboard/stat-card';
import { studentProgress, performanceTrend } from '@/lib/mock-data';
import { Sparkles } from 'lucide-react';

const riskSeries = [{ name: 'Risk Score', value: 27, fill: '#38bdf8' }];
const goalSeries = [
  { title: 'Attendance', value: '92%', accent: 'from-sky-500 to-indigo-500' },
  { title: 'Assignments On Time', value: '96%', accent: 'from-emerald-500 to-teal-500' },
  { title: 'Study Momentum', value: '4.2 hrs/day', accent: 'from-purple-500 to-fuchsia-500' }
];

export default function StudentDashboardPage() {
  return (
    <DashboardShell
      role="STUDENT"
      title="Student Growth Studio"
      subtitle="Track your progress, understand AI insights, and celebrate milestones."
      actions={
        <div className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-widest text-white/70">
          Keep Growing with EduBloom
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartWrapper title="AI Risk Meter" description="Personalized readiness score from 0 to 1">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart cx="50%" cy="50%" innerRadius="50%" outerRadius="90%" barSize={20} data={riskSeries} startAngle={90} endAngle={450}>
              <RadialBar dataKey="value" cornerRadius={10} fill="#38bdf8" />
              <Legend
                iconSize={10}
                layout="vertical"
                verticalAlign="middle"
                wrapperStyle={{ color: 'white', fontSize: '12px' }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            Your AI coach recommends a focus on consistent LMS activity this week.
          </div>
        </ChartWrapper>
        <div className="glass-card border-white/5 p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white">Momentum Boost</h3>
          <p className="text-sm text-white/60">Small wins compound. Celebrate progress and refresh your goals weekly.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {goalSeries.map(goal => (
              <StatCard key={goal.title} title={goal.title} value={goal.value} accent={goal.accent} />
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="rounded-full bg-sky-500/20 p-3 text-sky-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="text-sm text-white/80">
              Tip of the day: Block 45-minute focus sprints and log reflection notes after each session.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartWrapper title="Performance Trajectory" description="Attendance and GPA over the last semester">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Line type="monotone" dataKey="attendance" stroke="#38bdf8" strokeWidth={3} dot={{ stroke: '#38bdf8', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="gpa" stroke="#a855f7" strokeWidth={3} dot={{ stroke: '#a855f7', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <ChartWrapper title="Weekly Focus" description="How your time invested fuels outcomes">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={studentProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="metric" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={3} dot />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>
    </DashboardShell>
  );
}
