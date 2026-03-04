import { useState, useMemo } from 'react';
import { PlusIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import useTasks from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import SearchBar from '../components/SearchBar';

const Dashboard = () => {
  const { tasks, loading, mutating, addTask, editTask, removeTask, toggleStatus } =
    useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Client-side search filter
  const filteredTasks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return tasks;
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }, [tasks, searchQuery]);

  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmit = async (payload) => {
    let ok;
    if (editingTask) {
      ok = await editTask(editingTask._id, payload);
    } else {
      ok = await addTask(payload);
    }
    if (ok) setModalOpen(false);
  };

  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <ClipboardDocumentListIcon className="h-6 w-6 text-indigo-600" />
            <h1 className="text-xl font-bold text-gray-900">Task Manager</h1>
          </div>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Add Task
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {/* Stats bar */}
        <div className="mb-5 flex flex-wrap gap-3">
          <div className="flex-1 min-w-[120px] bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
            <p className="text-2xl font-bold text-gray-800">{tasks.length}</p>
            <p className="text-xs text-gray-500 mt-0.5">Total</p>
          </div>
          <div className="flex-1 min-w-[120px] bg-white rounded-xl border border-amber-100 p-3 text-center shadow-sm">
            <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
            <p className="text-xs text-gray-500 mt-0.5">Pending</p>
          </div>
          <div className="flex-1 min-w-[120px] bg-white rounded-xl border border-green-100 p-3 text-center shadow-sm">
            <p className="text-2xl font-bold text-green-600">{completedCount}</p>
            <p className="text-xs text-gray-500 mt-0.5">Completed</p>
          </div>
        </div>

        {/* Search bar */}
        <div className="mb-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Task list */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            {searchQuery ? (
              <>
                <p className="text-lg font-medium">No tasks match your search.</p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-sm text-indigo-500 hover:underline"
                >
                  Clear search
                </button>
              </>
            ) : (
              <>
                <ClipboardDocumentListIcon className="h-12 w-12 mx-auto mb-3 opacity-40" />
                <p className="text-lg font-medium">No tasks yet.</p>
                <button
                  onClick={openAddModal}
                  className="mt-2 text-sm text-indigo-500 hover:underline"
                >
                  Create your first task
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEditModal}
                onDelete={removeTask}
                onToggle={toggleStatus}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {modalOpen && (
        <TaskForm
          task={editingTask}
          onSubmit={handleSubmit}
          onClose={() => setModalOpen(false)}
          loading={mutating}
        />
      )}
    </div>
  );
};

export default Dashboard;
