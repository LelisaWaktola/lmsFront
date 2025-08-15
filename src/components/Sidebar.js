import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Sidebar() {
	const { isAuthenticated, user } = useAuth()

	return (
		<aside style={{ width: '220px', borderRight: '1px solid #e5e7eb', padding: '1rem' }}>
			<nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
				<Link to="/dashboard">Dashboard</Link>
				{isAuthenticated && (
					<>
						<Link to="/loans">My Loans</Link>
						<Link to="/loans/apply">Apply Loan</Link>
						{user?.role === 'ADMIN' && <Link to="/admin/approvals">Loan Approvals</Link>}
					</>
				)}
			</nav>
		</aside>
	)
}