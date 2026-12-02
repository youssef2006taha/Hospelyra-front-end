import {
  CalendarCheck2,
  CalendarClock,
  UsersRound,
  UserRound,
  ArrowUpRight,
  Activity,
  Clock3,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import DataTable from '../../components/ui/DataTable.jsx';
import PageHeading from '../../components/ui/PageHeading.jsx';
import StatCard from '../../components/ui/StatCard.jsx';

const statIcons = {
  patients: UsersRound,
  employees: UserRound,
  sessions: CalendarCheck2,
  upcoming: CalendarClock,
};

function Overview({ staticData }) {
  const maxActivity = Math.max(
    ...staticData.activity.days.map((day) => day.completed + day.scheduled),
  );

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow={staticData.eyebrow}
        title={staticData.title}
        subtitle={staticData.subtitle}
        action={
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-bg-card px-3.5 py-2.5 text-sm font-medium text-text-secondary sm:self-auto">
            <Clock3 size={16} className="text-primary" />
            {staticData.period}
          </div>
        }
      />

      <section aria-label={staticData.subtitle} className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {staticData.stats.map((stat) => {
          const Icon = statIcons[stat.key] || Activity;
          return <StatCard key={stat.key} stat={stat} icon={Icon} />;
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <article className="rounded-2xl border border-border bg-bg-card p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {staticData.activity.eyebrow}
              </p>
              <h2 className="mt-1.5 text-lg font-bold text-text-primary">
                {staticData.activity.title}
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                {staticData.activity.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
                {staticData.activity.legend.completed}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-primary/25" />
                {staticData.activity.legend.scheduled}
              </span>
            </div>
          </div>

          <div className="mt-6 flex h-48 items-end justify-between gap-2 border-b border-border px-1 sm:gap-4">
            {staticData.activity.days.map((day) => (
              <div key={day.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="flex h-[165px] w-full items-end justify-center gap-1">
                  <div
                    className="w-3 rounded-t-md bg-primary sm:w-5"
                    style={{ height: `${(day.completed / maxActivity) * 100}%` }}
                    title={`${staticData.activity.legend.completed}: ${day.completed}`}
                  />
                  <div
                    className="w-3 rounded-t-md bg-primary/25 sm:w-5"
                    style={{ height: `${(day.scheduled / maxActivity) * 100}%` }}
                    title={`${staticData.activity.legend.scheduled}: ${day.scheduled}`}
                  />
                </div>
                <span className="max-w-full truncate text-[10px] text-text-muted sm:text-xs">
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-bg-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {staticData.departments.eyebrow}
              </p>
              <h2 className="mt-1.5 text-lg font-bold text-text-primary">
                {staticData.departments.title}
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                {staticData.departments.subtitle}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary">
              <ArrowUpRight size={17} />
            </div>
          </div>
          <div className="mt-6 space-y-5">
            {staticData.departments.items.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-text-primary">{item.name}</span>
                  <span className="text-text-muted">{item.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-bg-hover">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-5 2xl:grid-cols-2">
        <article className="overflow-hidden rounded-2xl border border-border bg-bg-card">
          <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
            <div>
              <h2 className="text-base font-bold text-text-primary">
                {staticData.recentSessions.title}
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                {staticData.recentSessions.subtitle}
              </p>
            </div>
            <Link
              to="/sessions"
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-primary-light"
            >
              {staticData.recentSessions.viewAll}
            </Link>
          </div>
          <DataTable
            columns={staticData.recentSessions.columns}
            rows={staticData.recentSessions.rows}
            emptyState=""
          />
        </article>

        <article className="overflow-hidden rounded-2xl border border-border bg-bg-card">
          <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
            <div>
              <h2 className="text-base font-bold text-text-primary">
                {staticData.recentPatients.title}
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                {staticData.recentPatients.subtitle}
              </p>
            </div>
            <Link
              to="/patients"
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-primary-light"
            >
              {staticData.recentPatients.viewAll}
            </Link>
          </div>
          <DataTable
            columns={staticData.recentPatients.columns}
            rows={staticData.recentPatients.rows}
            emptyState=""
          />
        </article>
      </section>
    </div>
  );
}

export default Overview;
