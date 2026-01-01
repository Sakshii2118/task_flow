const TaskCard = ({ task, onEdit, onDelete }) => {
  const statusConfig = {
    pending: {
      bg: 'bg-amber-100',
      text: 'text-amber-700',
      icon: '⏳',
      gradient: 'from-amber-400 to-orange-500'
    },
    'in-progress': {
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      icon: '🚀',
      gradient: 'from-blue-400 to-cyan-500'
    },
    completed: {
      bg: 'bg-emerald-100',
      text: 'text-emerald-700',
      icon: '✅',
      gradient: 'from-emerald-400 to-teal-500'
    }
  };

  const priorityConfig = {
    low: {
      bg: 'bg-slate-100',
      text: 'text-slate-700',
      dot: 'bg-slate-400'
    },
    medium: {
      bg: 'bg-orange-100',
      text: 'text-orange-700',
      dot: 'bg-orange-500'
    },
    high: {
      bg: 'bg-red-100',
      text: 'text-red-700',
      dot: 'bg-red-500'
    }
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority];

  return (
    <div className="group glass rounded-2xl p-6 card-hover border-l-4 border-transparent hover:border-indigo-500 stagger-fade-in">
      {/* Header with actions */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
            {task.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {/* Status badge */}
            <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
              <span>{status.icon}</span>
              <span>{task.status.replace('-', ' ').toUpperCase()}</span>
            </span>
            
            {/* Priority badge */}
            <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${priority.bg} ${priority.text}`}>
              <span className={`w-2 h-2 rounded-full ${priority.dot} pulse-slow`}></span>
              <span>{task.priority.toUpperCase()}</span>
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
            title="Edit task"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
            title="Delete task"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Footer with date */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
        <div className={`flex items-center space-x-2 text-sm ${isOverdue ? 'text-red-600 font-semibold' : 'text-slate-500'}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatDate(task.dueDate)}</span>
          {isOverdue && <span className="text-xs">(Overdue)</span>}
        </div>

        {/* Progress indicator for in-progress tasks */}
        {task.status === 'in-progress' && (
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;