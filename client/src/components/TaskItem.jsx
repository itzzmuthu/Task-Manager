import { useNavigate } from 'react-router-dom';

const TaskItem = ({ task, onDelete, onToggle, deleting }) => {
  const navigate = useNavigate();

  const now = new Date();
  const due = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue  = due && due < now && task.status === 'pending';
  const isDueSoon  = due && !isOverdue && task.status === 'pending' && (due - now) / (1000 * 60 * 60 * 24) <= 2;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const borderColor = task.status === 'completed' ? '#86efac'
    : isOverdue ? '#fca5a5'
    : isDueSoon  ? '#fcd34d'
    : '#dde3ee';

  const bgColor = task.status === 'completed' ? '#f0fdf4'
    : isOverdue ? '#fff5f5'
    : '#ffffff';

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-md animate-slide-up"
      style={{ border: `1.5px solid ${borderColor}`, backgroundColor: bgColor }}
    >
      {/* Top row */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.status === 'completed'}
          onChange={() => onToggle(task)}
          className="mt-1 w-4 h-4 cursor-pointer shrink-0"
          style={{ accentColor: '#1A3263' }}
          title="Toggle completion"
        />
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold leading-snug truncate ${task.status === 'completed' ? 'line-through' : ''}`}
            style={{ color: task.status === 'completed' ? '#9aaece' : '#1A3263' }}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm mt-1 line-clamp-2 leading-relaxed" style={{ color: '#4d74ab' }}>
              {task.description}
            </p>
          )}
        </div>

        {/* Badge */}
        <span
          className="shrink-0 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap"
          style={
            task.status === 'completed'
              ? { backgroundColor: '#dcfce7', color: '#166534' }
              : isOverdue
              ? { backgroundColor: '#fee2e2', color: '#991b1b' }
              : isDueSoon
              ? { backgroundColor: '#fef9c3', color: '#854d0e' }
              : { backgroundColor: '#e8ecf3', color: '#1A3263' }
          }
        >
          {task.status === 'completed' ? '✅ Done'
            : isOverdue  ? '⚠️ Overdue'
            : isDueSoon  ? '⏰ Due Soon'
            : '🕐 Pending'}
        </span>
      </div>

      {/* Meta */}
      {(due || task.createdAt) && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs" style={{ color: '#6f8dba' }}>
          {due && (
            <span style={{ color: isOverdue ? '#ef4444' : isDueSoon ? '#d97706' : '#6f8dba', fontWeight: isOverdue || isDueSoon ? 500 : 400 }}>
              📅 Due {formatDate(task.dueDate)}
            </span>
          )}
          <span>🗓 Created {formatDate(task.createdAt)}</span>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-2 pt-1 border-t" style={{ borderColor: '#e8ecf3' }}>
        <button
          onClick={() => navigate(`/edit/${task._id}`)}
          className="flex-1 flex items-center justify-center gap-1.5 text-sm py-2 rounded-lg transition-colors"
          style={{ border: '1.5px solid #1A3263', color: '#1A3263', backgroundColor: 'transparent' }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = '#e8ecf3'}
          onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          disabled={deleting}
          className="flex-1 flex items-center justify-center gap-1.5 text-sm py-2 rounded-lg transition-colors disabled:opacity-50"
          style={{ border: '1.5px solid #fca5a5', color: '#dc2626', backgroundColor: 'transparent' }}
          onMouseOver={e => { if (!deleting) e.currentTarget.style.backgroundColor = '#fff5f5'; }}
          onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
};

export default TaskItem;