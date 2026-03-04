import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as api from '../api/taskApi';

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mutating, setMutating] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.getTasks();
      setTasks(data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (payload) => {
    setMutating(true);
    try {
      const { data } = await api.createTask(payload);
      setTasks((prev) => [data.data, ...prev]);
      toast.success('Task created!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
      return false;
    } finally {
      setMutating(false);
    }
  };

  const editTask = async (id, payload) => {
    setMutating(true);
    try {
      const { data } = await api.updateTask(id, payload);
      setTasks((prev) => prev.map((t) => (t._id === id ? data.data : t)));
      toast.success('Task updated!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
      return false;
    } finally {
      setMutating(false);
    }
  };

  const removeTask = async (id) => {
    setMutating(true);
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete task');
    } finally {
      setMutating(false);
    }
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    await editTask(task._id, { ...task, status: newStatus });
  };

  return { tasks, loading, mutating, addTask, editTask, removeTask, toggleStatus };
};

export default useTasks;
