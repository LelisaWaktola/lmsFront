import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import LoanApproval from './pages/admin/LoanApproval.jsx'
import ApplyLoan from './pages/customer/ApplyLoan.jsx'
import MyLoans from './pages/customer/MyLoans.jsx'
import LoanDetails from './pages/customer/LoanDetails.jsx'
import NotFound from './pages/NotFound.jsx'
import { useAuth } from './context/AuthContext.jsx'

function ProtectedRoute({ children, roles }) {
	const { isAuthenticated, user } = useAuth()
	if (!isAuthenticated) return <Navigate to="/login" replace />
	if (roles && roles.length > 0 && !roles.includes(user?.role)) {
		return <Navigate to="/" replace />
	}
	return children
}

export default function App() {
	return (
		<div className="app-container">
			<Navbar />
			<div className="app-content" style={{ display: 'flex', minHeight: '100vh' }}>
				<Sidebar />
				<main style={{ flex: 1, padding: '1rem', width: '100%' }}>
					<Routes>
						<Route path="/" element={<Navigate to="/dashboard" replace />} />
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />

						<Route
							path="/dashboard"
							element={
								<ProtectedRoute>
									<Dashboard />
								</ProtectedRoute>
							}
						/>

						<Route
							path="/admin/approvals"
							element={
								<ProtectedRoute roles={["ADMIN"]}>
									<LoanApproval />
								</ProtectedRoute>
							}
						/>

						<Route
							path="/loans/apply"
							element={
								<ProtectedRoute roles={["CUSTOMER", "ADMIN"]}>
									<ApplyLoan />
								</ProtectedRoute>
							}
						/>

						<Route
							path="/loans"
							element={
								<ProtectedRoute roles={["CUSTOMER", "ADMIN"]}>
									<MyLoans />
								</ProtectedRoute>
							}
						/>

						<Route
							path="/loans/:loanId"
							element={
								<ProtectedRoute roles={["CUSTOMER", "ADMIN"]}>
									<LoanDetails />
								</ProtectedRoute>
							}
						/>

						<Route path="*" element={<NotFound />} />
					</Routes>
				</main>
			</div>
		</div>
	)
}