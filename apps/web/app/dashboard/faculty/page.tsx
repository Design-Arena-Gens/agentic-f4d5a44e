'use client';

import { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { ChartWrapper } from '@/components/dashboard/chart-wrapper';
import { NotificationPanel } from '@/components/dashboard/notification-panel';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { mockNotes, performanceTrend } from '@/lib/mock-data';
import { PenSquare } from 'lucide-react';

export default function FacultyDashboardPage() {
  const [notes] = useState(mockNotes);

  return (
    <DashboardShell
      role="FACULTY"
      title="Faculty Insight Portal"
      subtitle="Prioritize learners, capture notes, and coordinate interventions with guardians."
      actions={
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-white/90 text-slate-900 hover:bg-white">
              <PenSquare className="mr-2 h-4 w-4" /> New Counseling Note
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Counseling Note</DialogTitle>
              <DialogDescription>Document conversations, action steps, and upcoming follow-ups.</DialogDescription>
            </DialogHeader>
            <form className="mt-4 space-y-4">
              <Input placeholder="Student name" aria-label="Student name" />
              <Input placeholder="Summary" aria-label="Summary" />
              <textarea className="h-32 w-full rounded-md border border-white/10 bg-slate-900/40 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Counseling details" />
              <Button type="submit">Save Note</Button>
            </form>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card border-white/5 p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-white">Assigned Learners</h2>
          <table className="mt-4 w-full text-sm">
            <thead className="text-xs uppercase tracking-wide text-white/40">
              <tr>
                <th className="pb-3 text-left">Student</th>
                <th className="pb-3 text-left">Program</th>
                <th className="pb-3 text-left">Risk</th>
                <th className="pb-3 text-left">Last Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'Jordan Michaels', program: 'Data Science', risk: 'High', note: 'AI flagged engagement drop' },
                { name: 'Mia Chen', program: 'Biomechanics', risk: 'Medium', note: 'Weekly coaching initiated' },
                { name: 'Eli Thompson', program: 'Performing Arts', risk: 'Low', note: 'Steady progression' }
              ].map(student => (
                <tr key={student.name} className="hover:bg-white/5">
                  <td className="py-3">{student.name}</td>
                  <td>{student.program}</td>
                  <td>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">{student.risk}</span>
                  </td>
                  <td className="text-xs text-white/60">{student.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <NotificationPanel />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartWrapper title="Progress Momentum" description="Composite engagement index for your cohort">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceTrend}>
              <defs>
                <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Area type="monotone" dataKey="attendance" stroke="#14b8a6" fillOpacity={1} fill="url(#colorAttendance)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <div className="glass-card border-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Counseling Notes</h3>
          <div className="mt-4 space-y-4 text-sm">
            {notes.map(note => (
              <div key={note.summary} className="rounded-xl border border-white/5 bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>{note.author}</span>
                  <span>{note.timestamp}</span>
                </div>
                <p className="mt-3 text-sm text-white/80">{note.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
