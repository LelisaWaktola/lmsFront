import React, { useState } from 'react'
import { submitLoanApplication } from '../../api/loans.js'
import { useNavigate } from 'react-router-dom'

export default function ApplyLoan() {
	const [amount, setAmount] = useState('')
	const [termMonths, setTermMonths] = useState('12')
	const [purpose, setPurpose] = useState('Education')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	const navigate = useNavigate()

	async function handleSubmit(e) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			await submitLoanApplication({ amount: Number(amount), termMonths: Number(termMonths), purpose })
			navigate('/loans')
		} catch (err) {
			setError(err.response?.data?.message || 'Failed to submit application')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div style={{ maxWidth: 480 }}>
			<h2>Apply for a Loan</h2>
			<form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
				<label>
					Amount
					<input type="number" value={amount} onChange={e => setAmount(e.target.value)} required />
				</label>
				<label>
					Term (months)
					<input type="number" value={termMonths} onChange={e => setTermMonths(e.target.value)} required />
				</label>
				<label>
					Purpose
					<input value={purpose} onChange={e => setPurpose(e.target.value)} required />
				</label>
				{error && <p style={{ color: 'red' }}>{error}</p>}
				<button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
			</form>
		</div>
	)
}