'use client';

import { useMemo, useState } from 'react';
import { Eye, Pencil, Search, ShieldCheck, Trash2 } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';
import { adminUsersSeed, formatCurrency } from '@/lib/platform-data';

export default function AdminUsersPage() {
  const [users, setUsers] = useState(adminUsersSeed);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(
    () => users.filter((user) => `${user.name} ${user.email} ${user.id}`.toLowerCase().includes(search.toLowerCase())),
    [search, users]
  );

  const selectedUser = users.find((user) => user.id === selectedId);

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Admin users</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">User and academy account controls that actually respond.</h1>
        <div className="mt-6 flex items-center gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-700 dark:bg-slate-900">
          <Search className="h-4 w-4 text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search users, academies, or IDs" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <DashboardCard className="overflow-hidden">
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((user) => (
              <div key={user.id} className="flex flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{user.name}</h2>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-300">{user.type}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.status === 'active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : user.status === 'review' ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'}`}>{user.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user.email} · {user.city}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user.bookings} bookings · {formatCurrency(user.totalSpent)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setSelectedId(user.id)} className="rounded-2xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"><Eye className="h-4 w-4" /></button>
                  <button onClick={() => setUsers((current) => current.map((item) => item.id === user.id ? { ...item, verified: !item.verified } : item))} className="rounded-2xl border border-teal-200 p-3 text-teal-700 transition hover:bg-teal-50 dark:border-teal-500/20 dark:text-teal-300 dark:hover:bg-teal-500/10"><ShieldCheck className="h-4 w-4" /></button>
                  <button onClick={() => setUsers((current) => current.map((item) => item.id === user.id ? { ...item, status: item.status === 'active' ? 'suspended' : 'active' } : item))} className="rounded-2xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => setUsers((current) => current.filter((item) => item.id !== user.id))} className="rounded-2xl border border-rose-200 p-3 text-rose-700 transition hover:bg-rose-50 dark:border-rose-500/20 dark:text-rose-300 dark:hover:bg-rose-500/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{selectedUser ? 'Account detail' : 'Select an account'}</h2>
          {selectedUser ? (
            <div className="mt-5 space-y-4">
              {[
                ['ID', selectedUser.id],
                ['Name', selectedUser.name],
                ['Email', selectedUser.email],
                ['Phone', selectedUser.phone],
                ['Join date', selectedUser.joinDate],
                ['Total spent', formatCurrency(selectedUser.totalSpent)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[24px] bg-slate-50 px-4 py-3 dark:bg-slate-900">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
                  <p className="mt-1 font-medium text-slate-900 dark:text-white">{value}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Use the eye button on any row to inspect and edit the account detail pane.</p>
          )}
        </DashboardCard>
      </div>
    </div>
  );
}
