import { Plus } from 'lucide-react';

export default function Header({ onNewProject }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl">
            <img
              src="/logo.png"
              alt="ClientFlow Logo"
              className="h-full w-full scale-[1.8] object-contain"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              ClientFlow
            </h1>
            <p className="text-xs text-slate-500">
              Freelance client & project tracker
            </p>
          </div>
        </div>

        <button
          onClick={onNewProject}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Project</span>
          <span className="inline sm:hidden">New</span>
        </button>
      </div>
    </header>
  );
}