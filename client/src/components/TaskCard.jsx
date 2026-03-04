import { PencilSquareIcon, TrashIcon, CheckCircleIcon, ArrowUturnLeftIcon } from '@heroicons/react/24/outline';
import StatusBadge from './StatusBadge';

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  const isCompleted = task.status === 'Completed';

  return (
    <div
      className={`bg-white rounded-xl border shadow-sm p-4 transition-all hover:shadow-md ${
        isCompleted ? 'border-green-100 opacity-80' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left: content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={`text-base font-semibold text-gray-800 truncate ${
                isCompleted ? 'line-through text-gray-400' : ''
              }`}
            >
              {task.title}
            </h3>
            <StatusBadge status={task.status} />
          </div>

          {task.description && (
            <p
              className={`mt-1 text-sm leading-relaxed ${
                isCompleted ? 'text-gray-400' : 'text-gray-500'
              }`}
            >
              {task.description}
            </p>
          )}

          <p className="mt-2 text-xs text-gray-400">
            Created {formatDate(task.createdAt)}
          </p>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Toggle status */}
          <button
            onClick={() => onToggle(task)}
            title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
            className={`p-1.5 rounded-lg transition-colors ${
              isCompleted
                ? 'text-amber-500 hover:bg-amber-50'
                : 'text-green-500 hover:bg-green-50'
            }`}
          >
            {isCompleted ? (
              <ArrowUturnLeftIcon className="h-4 w-4" />
            ) : (
              <CheckCircleIcon className="h-4 w-4" />
            )}
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(task)}
            title="Edit task"
            className="p-1.5 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <PencilSquareIcon className="h-4 w-4" />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(task._id)}
            title="Delete task"
            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
