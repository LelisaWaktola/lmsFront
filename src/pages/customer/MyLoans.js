import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyLoans } from '../../api/loans.js'

export default function MyLoans() {
	const [loans, setLoans] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		async function run() {
			setError('')
			try {
				const data = await getMyLoans()
				setLoans(data)
			} catch (err) {
				setError(err.response?.data?.message || 'Failed to load loans')
			} finally {
				setLoading(false)
			}
		}
		run()
	}, [])

	if (loading) return <p>Loading...</p>
	if (error) return <p style={{ color: 'red' }}>{error}</p>

	return (
		<div>
			<h2>My Loans</h2>
			{loans.length === 0 ? (
				<p>No loans yet.</p>
			) : (
				<ul>
					{loans.map(loan => (
						<li key={loan.id}>
							<Link to={`/loans/${loan.id}`}>Loan #{loan.id} - {loan.amount} ({loan.status})</Link>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}