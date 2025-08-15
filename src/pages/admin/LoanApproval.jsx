import React, { useEffect, useState } from 'react'
import { approveLoan, listPendingLoans, rejectLoan } from '../../api/loans.js'

export default function LoanApproval() {
	const [pending, setPending] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	async function refresh() {
		setLoading(true)
		setError('')
		try {
			const list = await listPendingLoans()
			setPending(list)
		} catch (err) {
			setError(err.response?.data?.message || 'Failed to load pending loans')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		refresh()
	}, [])

	async function onApprove(id) {
		await approveLoan(id)
		refresh()
	}

	async function onReject(id) {
		const reason = prompt('Enter rejection reason:')
		if (!reason) return
		await rejectLoan(id, reason)
		refresh()
	}

	if (loading) return <p>Loading...</p>
	if (error) return <p style={{ color: 'red' }}>{error}</p>

	return (
		<div>
			<h2>Pending Loans</h2>
			{pending.length === 0 ? (
				<p>No pending loans</p>
			) : (
				<table border="1" cellPadding="6">
					<thead>
						<tr>
							<th>ID</th>
							<th>Applicant</th>
							<th>Amount</th>
							<th>Term</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{pending.map(item => (
							<tr key={item.id}>
								<td>{item.id}</td>
								<td>{item.applicantName}</td>
								<td>{item.amount}</td>
								<td>{item.termMonths} months</td>
								<td>
									<button onClick={() => onApprove(item.id)}>Approve</button>
									<button onClick={() => onReject(item.id)} style={{ marginLeft: 8 }}>Reject</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	)
}