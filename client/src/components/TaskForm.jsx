import { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, loading = false, initialData = {}, onCancel }) => {
  const [form, setForm] = useState({
    title:       '',
    description: '',
    status:      'pending',
    dueDate:     '',
  });
  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (initialData?._id) {
      setForm({
        title:       initialData.title       || '',
        description: initialData.description || '',
        status:      initialData.status      || 'pending',
        dueDate:     initialData.dueDate
          ? new Date(initialData.dueDate).toISOString().split('T')[0]
          : '',
      });
    }
  }, [initialData?._id]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (form.title.trim().length > 100) errs.title = 'Title must be under 100 characters';
    if (form.description.length > 500) errs.description = 'Description must be under 500 characters';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit({
      title:       form.title.trim(),
      description: form.description.trim(),
      status:      form.status,
      dueDate:     form.dueDate || null,
    });
  };

  const isEditing = !!initialData?._id;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-1.5" style={{ color: "#1A3263" }}>
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Review pull request"
          maxLength={100}
          className={`input-field ${errors.title ? 'border-red-400 focus:ring-red-300' : ''}`}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-500">{errors.title}</p>
        )}
        <p className="mt-1 text-xs text-gray-400 text-right">{form.title.length}/100</p>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1.5" style={{ color: "#1A3263" }}>
          Description
          <span className="text-gray-400 font-normal ml-1">(optional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add more details about this task..."
          rows={3}
          maxLength={500}
          className={`input-field resize-none ${errors.description ? 'border-red-400 focus:ring-red-300' : ''}`}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-500">{errors.description}</p>
        )}
        <p className="mt-1 text-xs text-gray-400 text-right">{form.description.length}/500</p>
      </div>

      {/* Status + Due Date row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="status" className="block text-sm font-medium mb-1.5" style={{ color: "#1A3263" }}>
            Status
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="input-field cursor-pointer"
          >
            <option value="pending">🕐 Pending</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium mb-1.5" style={{ color: "#1A3263" }}>
            Due Date
            <span className="text-gray-400 font-normal ml-1">(optional)</span>
          </label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary w-full sm:w-auto"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Saving...
            </>
          ) : (
            isEditing ? 'Update Task' : 'Create Task'
          )}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;