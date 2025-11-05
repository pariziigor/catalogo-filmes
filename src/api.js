import axios from 'axios';

const api = axios.create({
  baseURL: 'https://690ba8fe6ad3beba00f5cf91.mockapi.io/' // Ex: 'https://seu-id.mockapi.io/'
});

export default api;