import { BadgeCheck, CalendarDays, Check, CreditCard } from 'lucide-react';
import PageHeading from '../../components/ui/PageHeading.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';

function Subscription({ staticData }) {
  return (
    <div className="space-y-7">
      <PageHeading
        eyebrow={staticData.eyebrow}
        title={staticData.title}
        subtitle={staticData.subtitle}
      />

      <section className="overflow-hidden rounded-2xl border border-primary/25 bg-bg-card">
        <div className="flex flex-col gap-5 border-b border-border bg-primary-light/35 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-surface text-primary">
              <CreditCard size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {staticData.currentPlan}
              </p>
              <h2 className="mt-1 text-2xl font-black text-text-primary">
                {staticData.current.name}
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-text-secondary">
                {staticData.current.description}
              </p>
            </div>
          </div>
          <StatusBadge status={{ key: 'active', label: staticData.active }} />
        </div>

        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-black tracking-tight text-text-primary">
                {staticData.current.price}
              </span>
              <span className="pb-1 text-sm text-text-muted">
                {staticData.current.period}
              </span>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-bg-secondary p-3">
                <CalendarDays size={17} className="shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-text-muted">{staticData.startDateLabel}</p>
                  <p className="mt-0.5 text-sm font-semibold text-text-primary">
                    {staticData.current.startDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-bg-secondary p-3">
                <CalendarDays size={17} className="shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-text-muted">{staticData.endDateLabel}</p>
                  <p className="mt-0.5 text-sm font-semibold text-text-primary">
                    {staticData.current.endDate}
                  </p>
                </div>
              </div>
              <p className="text-xs text-text-muted">{staticData.current.renewal}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-text-primary">
              {staticData.includedTitle}
            </h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {staticData.current.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                    <Check size={13} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-black text-text-primary">
            {staticData.comparisonTitle}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {staticData.comparisonSubtitle}
          </p>
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          {staticData.plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl border bg-bg-card p-5 ${
                plan.featured ? 'border-primary/50' : 'border-border'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">{plan.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-text-muted">{plan.description}</p>
                </div>
                {plan.featured && <BadgeCheck size={20} className="shrink-0 text-primary" />}
              </div>
              <div className="mt-5 flex items-end gap-1.5">
                <span className="text-3xl font-black text-text-primary">{plan.price}</span>
                <span className="pb-1 text-xs text-text-muted">{plan.period}</span>
              </div>
              <ul className="mt-5 flex-1 space-y-3 border-t border-border pt-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                    <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`mt-6 w-full rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  plan.featured
                    ? 'border border-primary/30 bg-primary-light text-primary'
                    : 'border border-border bg-bg-secondary text-text-primary hover:border-primary/40'
                }`}
              >
                {plan.action}
              </button>
            </article>
          ))}
        </div>
        <p className="text-xs text-text-muted">{staticData.prototypeNote}</p>
      </section>
    </div>
  );
}

export default Subscription;
