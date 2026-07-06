import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Change this later to your backend URL
  timeout: 10000,
});

export default api;
