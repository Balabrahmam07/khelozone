import DashboardCard from '@/app/components/dashboard/DashboardCard';

export default function RewardsPage() {
  const rewards = [
    { id: 1, name: 'Booking Bonus', points: 100, description: 'Earn points on every booking' },
    { id: 2, name: 'Referral Bonus', points: 500, description: 'Invite friends and earn rewards' },
    { id: 3, name: 'Loyalty Badge', points: 250, description: 'Play regularly to unlock badges' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Rewards</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">A cleaner rewards control page for retention programs.</h1>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ['Total rewards', '24,850'],
          ['Active users', '8,942'],
          ['Redeemed', '12,420'],
        ].map(([label, value]) => (
          <DashboardCard key={label} className="p-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
          </DashboardCard>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {rewards.map((reward) => (
          <DashboardCard key={reward.id} className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-600 dark:text-teal-300">{reward.points} points</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{reward.name}</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{reward.description}</p>
            <button className="mt-5 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
              Enable reward
            </button>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
}
