import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerRequest } from '../../api/auth.js'

export default function Register() {
	const navigate = useNavigate()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [role, setRole] = useState('CUSTOMER')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	async function handleSubmit(e) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			await registerRequest({ name, email, password, role })
			navigate('/login')
		} catch (err) {
			setError(err.response?.data?.message || 'Registration failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div style={{ maxWidth: 480, margin: '2rem auto' }}>
			<h2>Register</h2>
			<form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
				<label>
					Name
					<input value={name} onChange={e => setName(e.target.value)} required />
				</label>
				<label>
					Email
					<input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
				</label>
				<label>
					Password
					<input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
				</label>
				<label>
					Role
					<select value={role} onChange={e => setRole(e.target.value)}>
						<option value="CUSTOMER">Customer</option>
						<option value="ADMIN">Admin</option>
					</select>
				</label>
				{error && <p style={{ color: 'red' }}>{error}</p>}
				<button type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</button>
			</form>
			<p>Already have an account? <Link to="/login">Login</Link></p>
		</div>
	)
}