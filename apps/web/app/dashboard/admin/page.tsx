'use client';

import { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';
import { Button } from '@/components/ui/button';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { StatCard } from '@/components/dashboard/stat-card';
import { ChartWrapper } from '@/components/dashboard/chart-wrapper';
import { NotificationPanel } from '@/components/dashboard/notification-panel';
import { analyticsOverview, riskDistribution, performanceTrend } from '@/lib/mock-data';
import { BellPlus, UploadCloud } from 'lucide-react';

const COLORS = ['#34d399', '#fbbf24', '#f97316'];

export default function AdminDashboardPage() {
  const overviewCards = useMemo(() => {
    const accents = ['from-fuchsia-500 to-purple-600', 'from-rose-500 to-orange-500', 'from-emerald-500 to-teal-500', 'from-sky-500 to-indigo-500'];
    return analyticsOverview.map((item, index) => ({
      ...item,
      accent: accents[index % accents.length]
    }));
  }, []);

  return (
    <DashboardShell
      role="ADMIN"
      title="Institution Analytics Command Center"
      subtitle="Monitor performance, orchestrate interventions, and empower your faculty network."
      actions={
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10">
            <UploadCloud className="mr-2 h-4 w-4" /> Import CSV
          </Button>
          <Button size="sm" className="bg-white/90 text-slate-900 hover:bg-white">
            <BellPlus className="mr-2 h-4 w-4" /> Send Alert
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map(card => (
          <StatCard key={card.title} title={card.title} value={card.value} change={card.change} accent={card.accent} />
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartWrapper title="Risk Distribution" description="AI-classified risk tiers across the institution">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
                {riskDistribution.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <ChartWrapper title="Engagement Trend" description="Attendance and GPA improvements month over month">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="4 8" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Line type="monotone" dataKey="attendance" stroke="#38bdf8" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="gpa" stroke="#c084fc" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <NotificationPanel />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartWrapper title="Faculty Adoption" description="Alerts initiated by faculty teams this quarter">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analyticsOverview}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="title" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Bar dataKey="value" fill="#a855f7" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <div className="glass-card border-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Realtime Actions</h3>
          <p className="text-sm text-muted-foreground">
            Launch institution-wide nudges, configure alert policies, and sync with the AI support desk.
          </p>
          <div className="mt-6 space-y-4 text-sm">
            {['Trigger motivation campaigns', 'Assign guardianship briefs', 'Schedule faculty listening tour'].map(action => (
              <div key={action} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-3">
                <p>{action}</p>
                <Button variant="ghost" size="sm" className="text-primary">
                  Launch
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
