import axios from 'axios';

const apiBase = import.meta.env.VITE_API_BASE || 'https://safarbuddy-backend.onrender.com';

export const api = axios.create({
	baseURL: apiBase || '/',
});

export async function planTrip(query: string, preferences?: any) {
	const r = await api.post('/api/plan-trip', { query, preferences });
	return r.data;
}

export async function listStates() {
	const r = await api.get('/api/states');
	return r.data;
}

export async function getState(slug: string) {
	const r = await api.get(`/api/states/${slug}`);
	return r.data;
}

export async function getRecommendations(params: { mood?: string; season?: string; budgetInINR?: number | string }) {
	const r = await api.get('/api/recommendations', { params });
	return r.data;
}

export default api;
