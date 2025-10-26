'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { ChartWrapper } from '@/components/dashboard/chart-wrapper';
import { guardianSnapshot, guardianNotes, performanceTrend } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';

export default function GuardianDashboardPage() {
  return (
    <DashboardShell
      role="GUARDIAN"
      title="Guardian Connection Hub"
      subtitle="Partner with faculty, understand progress, and receive timely AI insights."
      actions={
        <Button size="sm" className="bg-white/90 text-slate-900 hover:bg-white">
          <DownloadCloud className="mr-2 h-4 w-4" /> Download Progress Report
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card border-white/5 p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white">{guardianSnapshot.child}</h3>
          <p className="text-sm text-white/60">Program: {guardianSnapshot.program}</p>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[{ label: 'GPA', value: guardianSnapshot.gpa }, { label: 'Attendance', value: guardianSnapshot.attendance }, { label: 'AI Risk Level', value: guardianSnapshot.risk }, { label: 'Focus Area', value: 'Project-Based Learning' }].map(item => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/60">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/80">
            AI Guidance: Encourage Avery to continue daily reflective journaling to sustain quiz confidence ahead of finals.
          </div>
        </div>
        <div className="glass-card border-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Faculty Notes</h3>
          <div className="mt-4 space-y-4 text-sm">
            {guardianNotes.map(note => (
              <div key={note.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>{note.educator}</span>
                  <span>{note.time}</span>
                </div>
                <p className="mt-3 text-white/80">{note.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartWrapper title="Progress Trend" description="Attendance, GPA, and AI wellness index">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceTrend}>
              <defs>
                <linearGradient id="guardianGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Area type="monotone" dataKey="attendance" stroke="#f59e0b" fillOpacity={1} fill="url(#guardianGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <div className="glass-card border-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Action Checklist</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {['Review AI weekly summary', 'Confirm counseling appointment Wednesday', 'Upload family support plan'].map(action => (
              <li key={action} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
                <span>{action}</span>
                <span className="text-xs text-emerald-300">In progress</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}
