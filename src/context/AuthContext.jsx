import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
	const [token, setToken] = useState(() => localStorage.getItem('auth_token') || '')
	const [user, setUser] = useState(() => {
		const raw = localStorage.getItem('auth_user')
		return raw ? JSON.parse(raw) : null
	})

	useEffect(() => {
		if (token) {
			axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
			localStorage.setItem('auth_token', token)
		} else {
			delete axios.defaults.headers.common['Authorization']
			localStorage.removeItem('auth_token')
		}
	}, [token])

	useEffect(() => {
		if (user) localStorage.setItem('auth_user', JSON.stringify(user))
		else localStorage.removeItem('auth_user')
	}, [user])

	const value = useMemo(() => ({
		token,
		user,
		isAuthenticated: Boolean(token),
		login: (nextToken, nextUser) => {
			setToken(nextToken)
			setUser(nextUser)
		},
		logout: () => {
			setToken('')
			setUser(null)
		}
	}), [token, user])

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
	const ctx = useContext(AuthContext)
	if (!ctx) throw new Error('useAuth must be used within AuthProvider')
	return ctx
}