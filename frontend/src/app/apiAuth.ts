import axios from 'axios';
import { logOut, setCredentials } from '../ApiSlices/authSlice';
import { API_URL } from './config';
import { store } from './store';

// Many pages call fetch or axios directly. Signing requests here covers all of them in one place.
const nativeFetch = window.fetch.bind(window);
const isApi = (url?: string) => Boolean(url?.startsWith(`${API_URL}/`));

async function requestToken(): Promise<string | null> {
  const response = await nativeFetch(`${API_URL}/auth/refresh`, { credentials: 'include' });
  if (!response.ok) {
    store.dispatch(logOut());
    return null;
  }
  const { accessToken, currentUser } = await response.json();
  store.dispatch(setCredentials({ accessToken, currentUser }));
  return accessToken;
}

let pending: Promise<string | null> | null = null;
/** Access tokens last 15 minutes. Requests that fail together share one renewal. */
const renewToken = () => (pending ??= requestToken().finally(() => { pending = null; }));

export function installApiAuth() {
  window.fetch = async (input, init) => {
    const request = new Request(input, init);
    const token = store.getState().auth.token;
    // A caller that set its own header, such as RTK Query, also handles its own renewal.
    if (!isApi(request.url) || !token || request.headers.has('authorization')) return nativeFetch(request);

    const retry = request.clone();
    request.headers.set('authorization', `Bearer ${token}`);
    const response = await nativeFetch(request);
    if (response.status !== 401) return response;

    const renewed = await renewToken();
    if (!renewed) return response;
    retry.headers.set('authorization', `Bearer ${renewed}`);
    return nativeFetch(retry);
  };

  axios.interceptors.request.use((config) => {
    const token = store.getState().auth.token;
    if (token && isApi(config.url)) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  axios.interceptors.response.use(undefined, async (error) => {
    const config = error.config;
    if (error.response?.status !== 401 || !isApi(config?.url) || config.retried) throw error;
    if (!(await renewToken())) throw error;
    config.retried = true;
    return axios(config);
  });
}
