"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { LogOut, Plus, Edit2, Trash2, CheckCircle2, Circle, Search, Filter } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks', {
        params: { page, title: search, status: statusFilter }
      });
      setTasks(res.data.data);
      setTotalPages(res.data.meta.totalPages);
    } catch (err) {
      router.push('/login');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page, search, statusFilter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.patch(`/tasks/${editingId}`, { title, description });
        toast.success('Task updated beautifully!');
      } else {
        await api.post('/tasks', { title, description, status: 'pending' });
        toast.success('New task created!');
      }
      fetchTasks();
      resetForm();
    } catch (err) {
      toast.error('Failed to save task');
    }
  };

  const handleToggle = async (id: number) => {
    try {
      await api.patch(`/tasks/${id}/toggle`);
      toast.success('Status updated');
      fetchTasks();
    } catch (err) {
      toast.error('Failed to toggle status');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task removed');
      fetchTasks();
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  const handleEdit = (t: Task) => {
    setEditingId(t.id);
    setTitle(t.title);
    setDescription(t.description || '');
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setEditingId(null);
    setIsFormOpen(false);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    router.push('/login');
  };

  return (
    <div className="min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="glass-panel rounded-2xl p-6 mb-8 flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-3">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-transparent bg-clip-text">TaskMaster</span> Orbit
            </h1>
            <p className="text-slate-500 mt-1 text-sm md:text-base">Organize your workflow with clarity and elegance.</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 bg-white/80 hover:bg-red-50 text-red-600 font-medium px-4 py-2.5 rounded-xl transition shadow-sm border border-red-100/50 hover:shadow-md backdrop-blur-md">
            <span className="hidden sm:inline">Logout</span>
            <LogOut size={18} />
          </button>
        </header>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 flex gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search size={18} className="text-slate-400" />
              </div>
              <input 
                className="input-field pl-11 bg-white/70 backdrop-blur-md shadow-sm border-white/40" 
                placeholder="Search tasks..." 
                value={search} onChange={e => {setSearch(e.target.value); setPage(1);}} 
              />
            </div>
            <div className="relative w-40 md:w-48">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter size={18} className="text-slate-400" />
              </div>
              <select 
                className="input-field pl-10 appearance-none bg-white/70 backdrop-blur-md shadow-sm border-white/40 cursor-pointer" 
                value={statusFilter} onChange={e => {setStatusFilter(e.target.value); setPage(1);}}
              >
                <option value="">All Tasks</option>
                <option value="pending">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)} 
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-[0_4px_14px_0_rgb(99,102,241,0.39)] hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
          >
            <Plus size={20} />
            {isFormOpen ? 'Close Form' : 'New Task'}
          </button>
        </div>

        {/* Form Panel (Animated toggle) */}
        {isFormOpen && (
          <div className="glass-panel p-6 rounded-2xl mb-8 animate-in fade-in slide-in-from-top-4 duration-300 border border-indigo-100">
            <h2 className="text-xl font-bold mb-4 text-slate-700 flex items-center gap-2">
              {editingId ? <><Edit2 size={20} className="text-indigo-500" /> Edit Task</> : <><Plus size={20} className="text-indigo-500" /> Create New Task</>}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input 
                className="input-field bg-white/60" 
                placeholder="What needs to be done?" value={title} onChange={e => setTitle(e.target.value)} required 
                autoFocus
              />
              <textarea 
                className="input-field bg-white/60 min-h-[100px] resize-y" 
                placeholder="Add some details... (Optional)" value={description} onChange={e => setDescription(e.target.value)} 
              />
              <div className="flex justify-end gap-3 mt-2">
                <button type="button" onClick={resetForm} className="px-5 py-2.5 rounded-xl text-slate-600 font-medium hover:bg-slate-100 transition">
                  Cancel
                </button>
                <button type="submit" className="btn-primary w-auto px-8">
                  {editingId ? 'Save Changes' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Task List */}
        <div className="space-y-4">
          {tasks.map(t => (
            <div key={t.id} className="group glass p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-indigo-100/50 relative overflow-hidden">
              {t.status === 'completed' && <div className="absolute inset-y-0 left-0 w-1.5 bg-green-500"></div>}
              {t.status !== 'completed' && <div className="absolute inset-y-0 left-0 w-1.5 bg-yellow-400"></div>}
              
              <div className="pl-2 flex-1 flex flex-col gap-1.5 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <button onClick={() => handleToggle(t.id)} className={`flex-shrink-0 transition-colors ${t.status === 'completed' ? 'text-green-500 hover:text-green-600' : 'text-slate-300 hover:text-indigo-400'}`}>
                    {t.status === 'completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </button>
                  <h3 className={`font-bold text-lg truncate ${t.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {t.title}
                  </h3>
                </div>
                {t.description && (
                  <p className={`text-sm ml-9 line-clamp-2 ${t.status === 'completed' ? 'text-slate-400' : 'text-slate-500'}`}>
                    {t.description}
                  </p>
                )}
                <div className="ml-9 mt-1 flex items-center gap-2">
                  <span className={`text-xs px-2.5 py-1 rounded-md font-semibold ${t.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {t.status === 'completed' ? 'Completed' : 'In Progress'}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pl-9 sm:pl-0 sm:ml-auto">
                <button 
                  onClick={() => handleEdit(t)} 
                  className="p-2 sm:p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition tooltip-trigger flex items-center gap-1.5 text-sm font-medium"
                >
                  <Edit2 size={16} /> <span className="sm:hidden">Edit</span>
                </button>
                <button 
                  onClick={() => handleDelete(t.id)} 
                  className="p-2 sm:p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 transition flex items-center gap-1.5 text-sm font-medium"
                >
                  <Trash2 size={16} /> <span className="sm:hidden">Delete</span>
                </button>
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <div className="text-center py-16 glass-panel rounded-3xl flex flex-col items-center justify-center">
              <div className="bg-indigo-50 p-4 rounded-full mb-4">
                <Search size={32} className="text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-1">No tasks found</h3>
              <p className="text-slate-500 max-w-sm">
                {search || statusFilter ? "We couldn't find any tasks matching your filters. Try adjusting them." : "You're all caught up! Enjoy your day or create a new task above."}
              </p>
            </div>
          )}
        </div>

        {/* Pagination Wrapper */}
        {totalPages > 0 && (
          <div className="flex justify-between items-center mt-10 p-2 bg-white/50 backdrop-blur-md rounded-2xl shadow-sm border border-white">
            <button 
              disabled={page === 1} 
              onClick={() => setPage(page - 1)} 
              className="px-5 py-2.5 rounded-xl hover:bg-white transition disabled:opacity-40 disabled:hover:bg-transparent font-medium text-slate-700 w-28"
            >
              Previous
            </button>
            <span className="text-slate-600 font-medium px-4 bg-white/60 py-1.5 rounded-lg shadow-sm border border-slate-100">
              {page} / {totalPages}
            </span>
            <button 
              disabled={page >= totalPages} 
              onClick={() => setPage(page + 1)} 
              className="px-5 py-2.5 rounded-xl hover:bg-white transition disabled:opacity-40 disabled:hover:bg-transparent font-medium text-slate-700 w-28 text-right"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
