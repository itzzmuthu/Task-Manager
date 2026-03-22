import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { useAuth } from '../context/AuthContext';

const FILTERS = [
  { key: 'all',       label: 'All',       emoji: '📋' },
  { key: 'pending',   label: 'Pending',   emoji: '🕐' },
  { key: 'completed', label: 'Completed', emoji: '✅' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks,       setTasks]       = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [deletingId,  setDeletingId]  = useState(null);
  const [error,       setError]       = useState(null);
  const [filter,      setFilter]      = useState('all');
  const [showForm,    setShowForm]    = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleCreate = async (form) => {
    setFormLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/tasks', form);
      setTasks((prev) => [data, ...prev]);
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    setDeletingId(id);
    setError(null);
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggle = async (task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    setTasks((prev) => prev.map((t) => (t._id === task._id ? { ...t, status: newStatus } : t)));
    try {
      const { data } = await api.put(`/tasks/${task._id}`, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch {
      setTasks((prev) => prev.map((t) => (t._id === task._id ? { ...t, status: task.status } : t)));
      setError('Failed to update task status.');
    }
  };

  const counts = {
    all:       tasks.length,
    pending:   tasks.filter((t) => t.status === 'pending').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  const visible = tasks.filter((t) => {
    const matchesFilter = filter === 'all' || t.status === filter;
    const matchesSearch = !searchQuery ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-[calc(100vh-4rem)]" style={{ backgroundColor: '#fdf7ef' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: '#1A3263' }}>My Tasks</h1>
            <p className="text-sm mt-1" style={{ color: '#4d74ab' }}>
              Welcome back,{' '}
              <span className="font-semibold" style={{ color: '#1A3263' }}>{user?.name}</span>!
              {counts.pending > 0 && (
                <span className="ml-1">
                  You have <span className="font-semibold" style={{ color: '#1A3263' }}>{counts.pending}</span>{' '}
                  pending task{counts.pending !== 1 ? 's' : ''}.
                </span>
              )}
            </p>
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-150 shadow-sm"
            style={{ backgroundColor: '#1A3263', color: '#EFD2B0' }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#142755'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = '#1A3263'}
          >
            {showForm ? (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>Cancel</>
            ) : (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>New Task</>
            )}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {FILTERS.map(({ key, label, emoji }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className="rounded-xl p-4 text-center border-2 transition-all duration-150"
              style={
                filter === key
                  ? { backgroundColor: '#1A3263', borderColor: '#1A3263', color: '#EFD2B0', transform: 'scale(1.02)' }
                  : { backgroundColor: '#ffffff', borderColor: '#dde3ee', color: '#1A3263' }
              }
              onMouseOver={e => { if (filter !== key) e.currentTarget.style.borderColor = '#1A3263'; }}
              onMouseOut={e =>  { if (filter !== key) e.currentTarget.style.borderColor = '#dde3ee'; }}
            >
              <div className="text-xl sm:text-2xl font-bold">{counts[key]}</div>
              <div className="text-xs sm:text-sm mt-0.5 opacity-80">
                <span className="hidden sm:inline">{emoji} </span>{label}
              </div>
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm animate-fade-in">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="ml-3 font-bold hover:text-red-900">×</button>
          </div>
        )}

        {/* New task form */}
        {showForm && (
          <div className="rounded-2xl p-6 mb-6 animate-slide-up border" style={{ backgroundColor: '#ffffff', borderColor: '#dde3ee' }}>
            <h2 className="text-lg font-semibold mb-5" style={{ color: '#1A3263' }}>Create New Task</h2>
            <TaskForm onSubmit={handleCreate} loading={formLoading} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {/* Search */}
        {tasks.length > 0 && (
          <div className="relative mb-5">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#4d74ab' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tasks..." className="input-field pl-10" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 font-bold" style={{ color: '#4d74ab' }}>×</button>
            )}
          </div>
        )}

        {/* Task list */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3" style={{ color: '#4d74ab' }}>
            <svg className="animate-spin h-8 w-8" style={{ color: '#9aaece' }} fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <p className="text-sm">Loading your tasks...</p>
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-2" style={{ color: '#4d74ab' }}>
            <div className="text-5xl mb-2">{searchQuery ? '🔍' : filter === 'completed' ? '🎉' : '📭'}</div>
            <p className="font-medium" style={{ color: '#1A3263' }}>
              {searchQuery ? `No tasks matching "${searchQuery}"` : filter === 'completed' ? 'No completed tasks yet' : filter === 'pending' ? 'No pending tasks — great job!' : 'No tasks yet'}
            </p>
            {!searchQuery && filter === 'all' && <p className="text-sm">Click "New Task" to add your first task</p>}
          </div>
        ) : (
          <>
            <p className="text-xs mb-3" style={{ color: '#6f8dba' }}>
              Showing {visible.length} of {tasks.length} task{tasks.length !== 1 ? 's' : ''}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {visible.map((task) => (
                <TaskItem key={task._id} task={task} onDelete={handleDelete} onToggle={handleToggle} deleting={deletingId === task._id} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;