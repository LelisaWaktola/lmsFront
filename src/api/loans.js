import axios from 'axios'

export async function submitLoanApplication(payload) {
	const { data } = await axios.post('/api/loans', payload)
	return data
}

export async function getMyLoans() {
	const { data } = await axios.get('/api/loans/me')
	return data
}

export async function getLoanById(loanId) {
	const { data } = await axios.get(`/api/loans/${loanId}`)
	return data
}

export async function listPendingLoans() {
	const { data } = await axios.get('/api/admin/loans/pending')
	return data
}

export async function approveLoan(loanId) {
	const { data } = await axios.post(`/api/admin/loans/${loanId}/approve`)
	return data
}

export async function rejectLoan(loanId, reason) {
	const { data } = await axios.post(`/api/admin/loans/${loanId}/reject`, { reason })
	return data
}