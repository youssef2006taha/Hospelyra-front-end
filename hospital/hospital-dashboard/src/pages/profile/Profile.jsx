import { Building2, Globe2, MapPin, PencilLine, Phone, Mail } from 'lucide-react';
import PageHeading from '../../components/ui/PageHeading.jsx';

function Profile({ staticData }) {
  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow={staticData.eyebrow}
        title={staticData.title}
        subtitle={staticData.subtitle}
        action={
          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-bg-card px-4 py-2.5 text-sm font-semibold text-text-primary hover:border-primary/40 hover:text-primary"
          >
            <PencilLine size={16} />
            {staticData.editLabel}
          </button>
        }
      />

      <section className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <article className="rounded-2xl border border-border bg-bg-card p-5 sm:p-6">
          <div className="flex items-center gap-4 border-b border-border pb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
              <Building2 size={26} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-text-primary">
                {staticData.details[0].value}
              </h2>
              <p className="mt-1 text-xs text-text-muted">{staticData.details[1].value}</p>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold text-text-primary">
            {staticData.overview}
          </h3>
          <dl className="mt-3 divide-y divide-border">
            {staticData.details.map((item) => (
              <div key={item.label} className="flex items-start justify-between gap-4 py-3">
                <dt className="text-sm text-text-muted">{item.label}</dt>
                <dd className="text-end text-sm font-medium text-text-primary">{item.value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-5 text-sm font-bold text-text-primary">
            {staticData.departmentsTitle}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {staticData.departments.map((department) => (
              <span
                key={department}
                className="rounded-full bg-primary-light px-3 py-1.5 text-xs font-medium text-primary"
              >
                {department}
              </span>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-bg-card p-5 sm:p-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
              <Globe2 size={19} />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">{staticData.contact}</h2>
              <p className="mt-1 text-xs text-text-muted">{staticData.contactDescription}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {staticData.fields.map((field, index) => {
              const Icon = [Mail, Phone, MapPin, Globe2][index] || Mail;
              return (
                <label key={field.label} className="block text-sm font-medium text-text-secondary">
                  {field.label}
                  <span className="relative mt-2 block">
                    <Icon
                      size={16}
                      className="absolute start-3 top-1/2 -translate-y-1/2 text-text-muted"
                    />
                    <input
                      defaultValue={field.value}
                      className="w-full rounded-xl border border-border bg-bg-secondary py-2.5 ps-9 pe-3 text-sm text-text-primary outline-none focus:border-primary"
                    />
                  </span>
                </label>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col-reverse justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
            <p className="text-xs text-text-muted">{staticData.prototypeNote}</p>
            <button
              type="button"
              className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-text-inverse hover:bg-primary-hover"
            >
              {staticData.saveLabel}
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}

export default Profile;
