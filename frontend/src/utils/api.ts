import axios from 'axios';

// This will use the production URL if it exists, otherwise localhost
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});