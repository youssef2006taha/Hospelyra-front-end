import { useCallback, useEffect, useState } from 'react';
import { Activity, Building2, CreditCard, HeartPulse, RefreshCw, Users } from 'lucide-react';
import { useSelector } from 'react-redux';
import { fetchPlatformDashboard } from '../../api/dashboard.api.js';

const statIcons = {
  total: Building2,
  activeSubscriptions: CreditCard,
  plans: Activity,
  pending: Users,
  patients: HeartPulse,
};

function pickStats(data) {
  return {
    total: data?.hospitals?.total ?? 0,
    activeSubscriptions: data?.subscriptions?.byStatus?.active ?? 0,
    plans: data?.plans?.active ?? 0,
    pending: data?.hospitals?.byStatus?.pending ?? 0,
    patients: data?.patients?.total ?? 0,
  };
}

function Overview({ staticData }) {
  const theme = useSelector((state) => state.ui.theme);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchPlatformDashboard();
      setStats(pickStats(data));
    } catch {
      setStats(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const isEmpty =
    !loading && !error && stats !== null && Object.values(stats).every((v) => v === 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            {staticData.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-black text-text-primary md:text-4xl">
            {staticData.title}
          </h1>
        </div>
        <div className="rounded-full border border-border bg-bg-surface px-4 py-2 text-sm font-medium text-text-secondary">
          {theme === 'dark' ? staticData.status.dark : staticData.status.light}
        </div>
      </div>

      {loading && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5" aria-busy="true">
          {staticData.stats.map((stat) => (
            <div
              key={stat.key}
              className="h-[132px] animate-pulse rounded-[24px] border border-border bg-bg-surface"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="flex flex-col items-center gap-4 rounded-[24px] border border-danger/40 bg-bg-surface p-10 text-center">
          <p className="text-base font-semibold text-text-primary">{staticData.states.error}</p>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-inverse transition hover:bg-primary-hover"
          >
            <RefreshCw size={16} />
            {staticData.states.retry}
          </button>
        </div>
      )}

      {!loading && !error && isEmpty && (
        <div className="rounded-[24px] border border-border bg-bg-surface p-10 text-center text-base font-medium text-text-secondary">
          {staticData.states.empty}
        </div>
      )}

      {!loading && !error && stats && !isEmpty && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {staticData.stats.map((stat) => {
            const Icon = statIcons[stat.key] || Building2;

            return (
              <div key={stat.key} className="rounded-[24px] border border-border bg-bg-surface p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.tint}`}>
                    <Icon size={20} className="text-primary" />
                  </div>
                </div>

                <p className="mt-5 text-3xl font-black text-text-primary">{stats[stat.key] ?? 0}</p>
                <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Overview;
