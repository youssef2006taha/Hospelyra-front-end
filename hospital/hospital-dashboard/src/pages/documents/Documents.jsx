import { useMemo, useState } from 'react';
import { Eye, FileCheck2, FileText, Search, UploadCloud, X } from 'lucide-react';
import PageHeading from '../../components/ui/PageHeading.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';

function Documents({ staticData }) {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedDocument, setSelectedDocument] = useState(null);

  const visibleDocuments = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return staticData.documents.filter((document) => {
      const matchesTab = activeTab === 'all' || document.categoryKey === activeTab;
      const matchesSearch =
        !query ||
        `${document.name} ${document.category} ${document.owner}`
          .toLocaleLowerCase()
          .includes(query);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search, staticData]);

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow={staticData.eyebrow}
        title={staticData.title}
        subtitle={staticData.subtitle}
      />

      <section className="rounded-2xl border border-dashed border-primary/40 bg-primary-light/35 p-5 sm:p-7">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bg-surface text-primary">
            <UploadCloud size={23} />
          </div>
          <h2 className="mt-4 text-base font-bold text-text-primary">
            {staticData.uploadTitle}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {staticData.uploadDescription}
          </p>
          <p className="mt-2 text-xs text-text-muted">{staticData.uploadFormats}</p>
          <button
            type="button"
            className="mt-4 rounded-xl border border-border bg-bg-surface px-4 py-2.5 text-sm font-semibold text-text-primary hover:border-primary/40 hover:text-primary"
          >
            {staticData.browse}
          </button>
          <p className="mt-3 text-[11px] text-text-muted">{staticData.prototypeNote}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-full gap-1 overflow-x-auto pb-1">
            {staticData.tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeTab === tab.value
                    ? 'bg-primary text-text-inverse'
                    : 'text-text-secondary hover:bg-bg-hover'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <label className="relative block w-full lg:max-w-xs">
            <Search
              size={17}
              className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <span className="sr-only">{staticData.searchPlaceholder}</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={staticData.searchPlaceholder}
              className="w-full rounded-xl border border-border bg-bg-secondary py-2.5 ps-10 pe-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-primary"
            />
          </label>
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
          {visibleDocuments.map((document) => (
            <article
              key={document.id}
              className="rounded-xl border border-border bg-bg-surface p-4 transition-colors hover:border-primary/35"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <FileText size={19} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-text-primary">
                      {document.name}
                    </h3>
                    <p className="mt-1 text-xs text-text-muted">
                      {document.format} · {document.size}
                    </p>
                  </div>
                </div>
                <StatusBadge status={document.status} />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-text-muted">
                <span>{document.category}</span>
                <span>{document.date}</span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="truncate text-xs text-text-secondary">
                  {document.owner}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDocument(document)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary-light"
                >
                  <Eye size={14} />
                  {staticData.preview}
                </button>
              </div>
            </article>
          ))}
          {visibleDocuments.length === 0 && (
            <div className="rounded-xl border border-dashed border-border px-4 py-12 text-center text-sm text-text-muted sm:col-span-2 xl:col-span-3">
              {staticData.emptyState}
            </div>
          )}
        </div>
      </section>

      {selectedDocument && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label={staticData.close}
            onClick={() => setSelectedDocument(null)}
            className="absolute inset-0 cursor-default bg-slate-950/40 backdrop-blur-[2px]"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-preview-title"
            className="relative z-10 w-full max-w-xl rounded-2xl border border-border bg-bg-surface p-5 shadow-xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <FileCheck2 size={20} />
                </div>
                <div className="min-w-0">
                  <h2
                    id="document-preview-title"
                    className="truncate text-lg font-bold text-text-primary"
                  >
                    {selectedDocument.name}
                  </h2>
                  <p className="mt-1 text-xs text-text-muted">
                    {selectedDocument.format} · {selectedDocument.size}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={staticData.close}
                onClick={() => setSelectedDocument(null)}
                className="rounded-lg border border-border p-2 text-text-secondary hover:bg-bg-hover"
              >
                <X size={17} />
              </button>
            </div>
            <div className="mt-5 flex min-h-56 flex-col items-center justify-center rounded-xl border border-border bg-bg-secondary px-5 text-center">
              <FileText size={38} className="text-primary/70" />
              <p className="mt-3 text-sm font-semibold text-text-primary">
                {selectedDocument.name}
              </p>
              <p className="mt-1 text-xs text-text-muted">{staticData.previewNote}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-text-muted">
              <span>{selectedDocument.category}</span>
              <StatusBadge status={selectedDocument.status} />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default Documents;
