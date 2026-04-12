import DashboardCard from '@/app/components/dashboard/DashboardCard';

const bills = [
  { id: 1, academy: 'Elite Sports Academy', amount: 'Rs 5,000', date: '01 Apr 2026', status: 'Paid' },
  { id: 2, academy: 'Pro Tennis Court', amount: 'Rs 3,500', date: '05 Apr 2026', status: 'Pending' },
  { id: 3, academy: 'Cricket Hub', amount: 'Rs 7,200', date: '10 Apr 2026', status: 'Paid' },
];

export default function BillingsPage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Billings</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Settlements and payouts with a cleaner financial snapshot.</h1>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ['Total revenue', 'Rs 4,52,000'],
          ['Pending payouts', 'Rs 35,000'],
          ['This month settled', 'Rs 1,57,000'],
        ].map(([label, value]) => (
          <DashboardCard key={label} className="p-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
          </DashboardCard>
        ))}
      </div>

      <DashboardCard className="overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Academy settlements</h2>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {bills.map((bill) => (
            <div key={bill.id} className="flex flex-col gap-3 px-6 py-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{bill.academy}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{bill.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-slate-900 dark:text-white">{bill.amount}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${bill.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'}`}>{bill.status}</span>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}
