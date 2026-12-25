import { Search, X } from 'lucide-react';

const STATUSES = ['All', 'Lead', 'In Progress', 'Review', 'Completed'];

export default function FilterBar({
  selectedStatus,
  onStatusChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Status Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {STATUSES.map((status) => {
          const isActive = selectedStatus === status;
          return (
            <button
              key={status}
              onClick={() => onStatusChange(status)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative w-full sm:w-72">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects, clients, category..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-9 text-sm text-slate-900 placeholder-slate-400 shadow-xs transition outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}