import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginRequest } from '../../api/auth.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Login() {
	const { login } = useAuth()
	const navigate = useNavigate()
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	async function handleSubmit(e) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			const result = await loginRequest({ email, password })
			login(result.token, result.user)
			navigate('/dashboard')
		} catch (err) {
			setError(err.response?.data?.message || 'Login failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div style={{ maxWidth: 420, margin: '2rem auto' }}>
			<h2>Login</h2>
			<form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
				<label>
					Email
					<input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
				</label>
				<label>
					Password
					<input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
				</label>
				{error && <p style={{ color: 'red' }}>{error}</p>}
				<button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
			</form>
			<p>Don't have an account? <Link to="/register">Register</Link></p>
		</div>
	)
}