import { Calendar, Mail, Pencil, Trash2, CheckCircle2, Clock } from 'lucide-react';

const formatINR = (amount = 0) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const STATUS_STYLES = {
  Lead: 'bg-slate-100 text-slate-700 ring-slate-200',
  'In Progress': 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  Review: 'bg-amber-50 text-amber-700 ring-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

const CATEGORY_STYLES = {
  Website: 'bg-sky-50 text-sky-700',
  'Poster Design': 'bg-fuchsia-50 text-fuchsia-700',
  'Data Analysis': 'bg-violet-50 text-violet-700',
  Other: 'bg-slate-100 text-slate-600',
};

export default function ProjectCard({ project, onEdit, onDelete, onTogglePaid }) {
  const deadlineDate = project.deadline ? new Date(project.deadline) : null;
  const formattedDate = deadlineDate
    ? deadlineDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'No deadline';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue = deadlineDate && !project.isPaid && deadlineDate < today;

  return (
    <div className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm">
      <div>
        {/* Top badges */}
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${
              CATEGORY_STYLES[project.category] || CATEGORY_STYLES.Other
            }`}
          >
            {project.category}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
              STATUS_STYLES[project.status] || STATUS_STYLES.Lead
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Title & Client */}
        <h3 className="mt-3 text-base font-semibold tracking-tight text-slate-900">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-700">
          {project.clientName}
        </p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
          <Mail className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{project.clientEmail}</span>
        </p>

        {/* Budget & Deadline */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
              Budget
            </p>
            <p className="text-sm font-semibold text-slate-900 tabular-nums">
              {formatINR(project.budget)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
              Deadline
            </p>
            <p
              className={`mt-0.5 flex items-center justify-end gap-1 text-xs font-medium ${
                isOverdue ? 'text-rose-600' : 'text-slate-700'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{formattedDate}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <button
          onClick={() => onTogglePaid(project)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
            project.isPaid
              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
          }`}
        >
          {project.isPaid ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Paid
            </>
          ) : (
            <>
              <Clock className="h-3.5 w-3.5" />
              {isOverdue ? 'Overdue' : 'Unpaid'}
            </>
          )}
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(project)}
            aria-label="Edit project"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(project)}
            aria-label="Delete project"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}