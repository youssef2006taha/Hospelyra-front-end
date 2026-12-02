import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import DataTable from './DataTable.jsx';
import PageHeading from './PageHeading.jsx';
import RecordModal from './RecordModal.jsx';

function DirectoryPage({ staticData }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState({ open: false, mode: 'view', record: null });

  const filteredRows = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return staticData.rows.filter((row) => {
      const filterValue = row[staticData.filterKey];
      const normalizedFilter =
        filterValue && typeof filterValue === 'object' && 'key' in filterValue
          ? filterValue.key
          : filterValue;
      const matchesFilter = filter === 'all' || normalizedFilter === filter;
      const matchesSearch =
        !query ||
        staticData.searchFields.some((field) => {
          const value = row[field];
          const searchable =
            value && typeof value === 'object' && 'label' in value
              ? value.label
              : value;
          return String(searchable || '').toLocaleLowerCase().includes(query);
        });

      return matchesFilter && matchesSearch;
    });
  }, [filter, search, staticData]);

  const openModal = (mode, record = null) => {
    setModal({ open: true, mode, record });
  };

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow={staticData.eyebrow}
        title={staticData.title}
        subtitle={staticData.subtitle}
        action={
          <button
            type="button"
            onClick={() => openModal('add')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-primary-hover"
          >
            <Plus size={17} />
            {staticData.addLabel}
          </button>
        }
      />

      <section className="overflow-hidden rounded-2xl border border-border bg-bg-card">
        <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={17}
              className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={staticData.searchPlaceholder}
              className="w-full rounded-xl border border-border bg-bg-secondary py-2.5 ps-10 pe-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-primary"
            />
          </div>

          <label className="flex items-center gap-2 rounded-xl border border-border bg-bg-secondary px-3 py-2 text-sm text-text-secondary md:min-w-52">
            <SlidersHorizontal size={16} className="shrink-0 text-text-muted" />
            <span className="sr-only">{staticData.filterLabel}</span>
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="w-full bg-transparent text-text-primary outline-none"
            >
              {staticData.filterOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-bg-surface text-text-primary"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <DataTable
          columns={staticData.columns}
          rows={filteredRows}
          emptyState={staticData.emptyState}
          actions={staticData.tableActions}
          onView={(record) => openModal('view', record)}
          onEdit={(record) => openModal('edit', record)}
        />

        <div className="border-t border-border px-4 py-3 text-xs text-text-muted">
          {staticData.showing.replace('{count}', String(filteredRows.length))}
        </div>
      </section>

      <RecordModal
        open={modal.open}
        mode={modal.mode}
        record={modal.record}
        data={staticData.modal}
        onClose={() => setModal({ open: false, mode: 'view', record: null })}
      />
    </div>
  );
}

export default DirectoryPage;
