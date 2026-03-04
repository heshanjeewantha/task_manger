import axios from 'axios';

const BASE = '/api/tasks';

export const getTasks = (search = '') =>
  axios.get(BASE, { params: search ? { search } : {} });

export const createTask = (data) => axios.post(BASE, data);

export const updateTask = (id, data) => axios.put(`${BASE}/${id}`, data);

export const deleteTask = (id) => axios.delete(`${BASE}/${id}`);
