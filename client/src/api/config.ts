import axios from 'axios';

// Fallback to empty string so Vite proxy handles relative /api routes if VITE_API_URL is not explicitly set
const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export const api = axios.create({
  baseURL: BASE_URL,
});

export const getApiUrl = (endpoint: string) => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${BASE_URL}${cleanEndpoint}`;
};
