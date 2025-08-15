import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getLoanById } from '../../api/loans.js'

export default function LoanDetails() {
	const { loanId } = useParams()
	const [loan, setLoan] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		async function run() {
			setError('')
			try {
				const data = await getLoanById(loanId)
				setLoan(data)
			} catch (err) {
				setError(err.response?.data?.message || 'Failed to load loan details')
			} finally {
				setLoading(false)
			}
		}
		run()
	}, [loanId])

	if (loading) return <p>Loading...</p>
	if (error) return <p style={{ color: 'red' }}>{error}</p>
	if (!loan) return null

	return (
		<div>
			<h2>Loan #{loan.id}</h2>
			<ul>
				<li>Amount: {loan.amount}</li>
				<li>Status: {loan.status}</li>
				<li>Term: {loan.termMonths} months</li>
				<li>Purpose: {loan.purpose}</li>
			</ul>
		</div>
	)
}