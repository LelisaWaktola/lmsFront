import React from 'react'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Dashboard() {
	const { user } = useAuth()
	return (
		<div>
			<h2>Dashboard</h2>
			<p>Welcome {user?.name || user?.email}!</p>
		</div>
	)
}