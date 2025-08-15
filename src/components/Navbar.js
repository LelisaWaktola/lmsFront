import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
	const { isAuthenticated, user, logout } = useAuth()
	const navigate = useNavigate()

	function handleLogout() {
		logout()
		navigate('/login')
	}

	return (
		<header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', borderBottom: '1px solid #e5e7eb' }}>
			<Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
				<strong>LMS</strong>
			</Link>
			<nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
				{isAuthenticated ? (
					<>
						<span style={{ color: '#6b7280' }}>{user?.name || user?.username || user?.email}</span>
						<button onClick={handleLogout}>Logout</button>
					</>
				) : (
					<>
						<Link to="/login">Login</Link>
						<Link to="/register">Register</Link>
					</>
				)}
			</nav>
		</header>
	)
}