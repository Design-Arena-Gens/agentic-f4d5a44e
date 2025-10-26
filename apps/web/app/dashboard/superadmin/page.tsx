'use client';

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { ChartWrapper } from '@/components/dashboard/chart-wrapper';
import { institutions, superAdminPolicies } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Building2, Globe2 } from 'lucide-react';

const regionData = [
  { region: 'North', students: 540 },
  { region: 'East', students: 312 },
  { region: 'Coastal', students: 396 }
];

export default function SuperAdminDashboardPage() {
  return (
    <DashboardShell
      role="SUPERADMIN"
      title="Super Admin Governance Center"
      subtitle="Orchestrate policy, scale institutions, and monitor learning equity at a glance."
      actions={
        <Button size="sm" className="bg-white/90 text-slate-900 hover:bg-white">
          <Building2 className="mr-2 h-4 w-4" /> Add Institution
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card border-white/5 p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white">Institution Overview</h3>
          <table className="mt-4 w-full text-sm">
            <thead className="text-xs uppercase tracking-wide text-white/40">
              <tr>
                <th className="pb-3 text-left">Institution</th>
                <th className="pb-3 text-left">Students</th>
                <th className="pb-3 text-left">High Risk</th>
                <th className="pb-3 text-left">Region</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {institutions.map(inst => (
                <tr key={inst.name} className="hover:bg-white/5">
                  <td className="py-3 font-medium">{inst.name}</td>
                  <td>{inst.students}</td>
                  <td>
                    <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">{inst.highRisk}</span>
                  </td>
                  <td className="text-xs uppercase tracking-widest text-white/50">{inst.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="glass-card border-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Policy Insights</h3>
          <div className="mt-4 space-y-4 text-sm">
            {superAdminPolicies.map(policy => (
              <div key={policy.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-primary/80">{policy.title}</p>
                <p className="mt-2 text-white/70">{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartWrapper title="Regional Enrollment" description="Scaled learner engagement across partner networks">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="region" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
              <Bar dataKey="students" fill="#f472b6" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
        <div className="glass-card border-white/5 p-6 lg:col-span-2">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Globe2 className="h-5 w-5 text-rose-300" /> Global Policy Map
          </h3>
          <p className="mt-2 text-sm text-white/70">
            Coming soon: interactive map showing policy alignment, equity index, and AI readiness benchmarks by region.
          </p>
          <div className="mt-6 h-64 rounded-2xl border border-dashed border-white/20 bg-gradient-to-br from-rose-500/10 via-slate-900 to-red-500/10" />
        </div>
      </div>
    </DashboardShell>
  );
}
