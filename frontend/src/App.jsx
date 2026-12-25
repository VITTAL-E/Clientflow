import { useEffect, useMemo, useState } from 'react';
import { FolderKanban, Plus } from 'lucide-react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';
import {
  getProjects,
  getProjectStats,
  createProject,
  updateProject,
  deleteProject,
} from './services/api';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async (status = selectedStatus) => {
    try {
      setLoading(true);
      const [projectsRes, statsRes] = await Promise.all([
        getProjects(status),
        getProjectStats(),
      ]);
      setProjects(projectsRes.data?.data ?? projectsRes.data ?? []);
      setStats(statsRes.data?.data ?? statsRes.data ?? null);
    } catch (err) {
      showToast('Failed to load projects. Is the backend running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(selectedStatus);
  }, [selectedStatus]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.clientName?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  const handleOpenCreate = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      setSaving(true);
      if (editingProject) {
        await updateProject(editingProject._id, formData);
        showToast('Project updated');
      } else {
        await createProject(formData);
        showToast('Project created');
      }
      setIsModalOpen(false);
      setEditingProject(null);
      await fetchData(selectedStatus);
    } catch (err) {
      showToast(
        err.response?.data?.message || 'Could not save project',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}"?`)) return;
    try {
      await deleteProject(project._id);
      showToast('Project deleted');
      await fetchData(selectedStatus);
    } catch (err) {
      showToast('Could not delete project', 'error');
    }
  };

  const handleTogglePaid = async (project) => {
    try {
      await updateProject(project._id, { ...project, isPaid: !project.isPaid });
      showToast(
        !project.isPaid ? 'Marked as paid' : 'Marked as unpaid'
      );
      await fetchData(selectedStatus);
    } catch (err) {
      showToast('Could not update payment status', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onNewProject={handleOpenCreate} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <StatsBar stats={stats} loading={loading} />

        <FilterBar
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-56 animate-pulse rounded-xl border border-slate-200/80 bg-white p-5"
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <FolderKanban className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-900">
              No projects found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {searchQuery
                ? 'Try clearing your search or switching status tabs.'
                : 'Get started by adding your first client project.'}
            </p>
            {!searchQuery && (
              <button
                onClick={handleOpenCreate}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                <Plus className="h-4 w-4" />
                New Project
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                onTogglePaid={handleTogglePaid}
              />
            ))}
          </div>
        )}
      </main>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingProject={editingProject}
        saving={saving}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}