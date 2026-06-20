import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const createPaste = async (content) => {
  const res = await api.post('/paste', { content });
  return res.data;
};

export const fetchPaste = async (id) => {
  const res = await api.get(`/paste/${id}`);
  return res.data;
};
