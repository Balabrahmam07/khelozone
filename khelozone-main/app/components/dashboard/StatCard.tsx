'use client';

import type { LucideIcon } from 'lucide-react';
import DashboardCard from './DashboardCard';

const toneClasses = {
  blue: {
    iconWrap: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300',
    accent: 'text-blue-600 dark:text-blue-300',
  },
  green: {
    iconWrap: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-300',
    accent: 'text-green-600 dark:text-green-300',
  },
  amber: {
    iconWrap: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300',
    accent: 'text-amber-600 dark:text-amber-300',
  },
  violet: {
    iconWrap: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-300',
    accent: 'text-violet-600 dark:text-violet-300',
  },
  rose: {
    iconWrap: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300',
    accent: 'text-rose-600 dark:text-rose-300',
  },
};

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  hint: string;
  tone?: keyof typeof toneClasses;
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = 'blue',
}: StatCardProps) {
  const styles = toneClasses[tone];

  return (
    <DashboardCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
          <p className={`mt-2 text-sm font-medium ${styles.accent}`}>{hint}</p>
        </div>
        <div className={`rounded-2xl p-3 ${styles.iconWrap}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </DashboardCard>
  );
}
