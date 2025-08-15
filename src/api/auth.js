import axios from 'axios'

export async function loginRequest(credentials) {
	const { data } = await axios.post('/api/auth/login', credentials)
	return data
}

export async function registerRequest(payload) {
	const { data } = await axios.post('/api/auth/register', payload)
	return data
}

export async function meRequest() {
	const { data } = await axios.get('/api/auth/me')
	return data
}