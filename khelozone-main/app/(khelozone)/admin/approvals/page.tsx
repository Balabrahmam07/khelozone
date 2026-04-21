'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';
import { adminApprovalsSeed } from '@/lib/platform-data';

export default function AdminApprovalsPage() {
  const [items, setItems] = useState(adminApprovalsSeed.map((item) => ({ ...item, state: 'pending' })));

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Approvals</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Review academy onboarding in a more structured approval board.</h1>
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        {items.map((item) => (
          <DashboardCard key={item.id} className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{item.name}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.owner} · {item.location}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.state === 'approved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : item.state === 'rejected' ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300' : 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'}`}>{item.state}</span>
            </div>
            <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex justify-between"><span>Submitted</span><span>{item.submittedOn}</span></div>
              <div className="flex justify-between"><span>Courts</span><span>{item.courts}</span></div>
              <div className="flex justify-between"><span>Email</span><span>{item.email}</span></div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.sports.map((sport) => <span key={sport} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-300">{sport}</span>)}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.documents.map((document) => <span key={document} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">{document}</span>)}
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, state: 'approved' } : entry))} className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white">
                <CheckCircle2 className="h-4 w-4" />
                Approve
              </button>
              <button onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, state: 'rejected' } : entry))} className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
                <XCircle className="h-4 w-4" />
                Reject
              </button>
            </div>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
}
