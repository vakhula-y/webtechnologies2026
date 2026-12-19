import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000',
});

export const getGems = async (options = {}) => {
  const params = {};

  if (options.type && options.type !== 'all') {
    params.type = options.type;
  }

  if (options.search && options.search.trim()) {
    params.q = options.search.trim();
  }

  if (options.sort === 'cheap') {
    params._sort = 'price';
  } else if (options.sort === 'expensive') {
    params._sort = '-price';
  } else if (options.sort === 'carats') {
    params._sort = '-carats';
  }

  const response = await apiClient.get('/gems', { params });
  return response.data;
};

export const getGemById = async (id) => {
  const response = await apiClient.get(`/gems/${id}`);
  return response.data;
};

export const createGem = async (gemData) => {
  const response = await apiClient.post('/gems', gemData);
  return response.data;
};

export const replaceGem = async (id, gemData) => {
  const response = await apiClient.put(`/gems/${id}`, gemData);
  return response.data;
};

export const updateGem = async (id, partialData) => {
  const response = await apiClient.patch(`/gems/${id}`, partialData);
  return response.data;
};

export const deleteGem = async (id) => {
  const response = await apiClient.delete(`/gems/${id}`);
  return response.data;
};