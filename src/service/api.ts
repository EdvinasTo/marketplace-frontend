import axios from 'axios';

const ACCESS_TOKEN_STORAGE_KEY = 'marketplace-access-token';

const api = axios.create({
	baseURL: import.meta.env.API_BASE_URL,
	headers: { 'Content-Type': 'application/json' },
});

function readStoredAccessToken() {
	try {
		return localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
	} catch {
		return null;
	}
}

let accessToken: string | null = readStoredAccessToken();

export function setAccessToken(token: string | null) {
	accessToken = token;
	try {
		if (token) localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
		else localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
	} catch {
		// Keep the authenticated session available in memory if storage is unavailable.
	}
}

export function getStoredAccessToken() {
	return accessToken;
}

api.interceptors.request.use((config) => {
	if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
	return config;
});

export default api;
