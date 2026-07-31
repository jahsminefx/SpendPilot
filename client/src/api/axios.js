import axios from 'axios';
import { handleBrowserStorageRequest } from './browserStorageApi';

export const api = axios.create({
  baseURL: '/api/v1',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('spendpilot_token');
  const orgId = localStorage.getItem('spendpilot_org_id');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (orgId) {
    config.headers['x-organization-id'] = orgId;
  }

  return config;
});

// Intercept network failures or static environment responses to fallback seamlessly to client-side Browser Storage Engine
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    // If running on static host (GitHub Pages / static preview) or network connection failed
    if (!error.response || error.code === 'ERR_NETWORK' || error.response.status === 404) {
      console.info('[SpendPilot Browser Mode] Server unreachable or static environment. Routing request to local Browser Storage Engine:', config.url);
      try {
        const localRes = await handleBrowserStorageRequest(config.method, config.url, config.data ? JSON.parse(config.data) : {});
        return Promise.resolve(localRes);
      } catch (err) {
        console.error('[SpendPilot Browser Mode Error]', err);
      }
    }
    return Promise.reject(error);
  }
);
