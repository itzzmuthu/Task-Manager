import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';

const EditTask = () => {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const [task,     setTask]     = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const { data } = await api.get(`/tasks/${id}`);
        setTask(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Task not found.');
      } finally {
        setFetching(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleUpdate = async (form) => {
    setLoading(true);
    setError(null);
    try {
      await api.put(`/tasks/${id}`, form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task.');
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center" style={{ backgroundColor: '#fdf7ef' }}>
      <div className="flex flex-col items-center gap-3" style={{ color: '#4d74ab' }}>
        <svg className="animate-spin h-8 w-8" style={{ color: '#9aaece' }} fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
        <p className="text-sm">Loading task...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)]" style={{ backgroundColor: '#fdf7ef' }}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-sm font-medium mb-6 transition-colors group"
          style={{ color: '#1A3263' }}
          onMouseOver={e => e.currentTarget.style.color = '#142755'}
          onMouseOut={e => e.currentTarget.style.color = '#1A3263'}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>

        <div className="rounded-2xl p-6 sm:p-8 shadow-sm border" style={{ backgroundColor: '#ffffff', borderColor: '#dde3ee' }}>
          <div className="mb-6">
            <h1 className="text-xl font-bold" style={{ color: '#1A3263' }}>Edit Task</h1>
            <p className="text-sm mt-1" style={{ color: '#4d74ab' }}>Update the details of your task below.</p>
          </div>

          {error && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm animate-fade-in">
              <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-9v4a1 1 0 102 0V9a1 1 0 10-2 0zm1-4a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {task ? (
            <TaskForm onSubmit={handleUpdate} loading={loading} initialData={task} onCancel={() => navigate('/')} />
          ) : (
            <div className="text-center py-8" style={{ color: '#4d74ab' }}>
              <p>Task could not be loaded.</p>
              <button onClick={() => navigate('/')} className="mt-3 btn-secondary text-sm">Return to Dashboard</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditTask;