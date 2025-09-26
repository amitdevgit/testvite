import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) {
      navigate('/login')
    }
  }, [token, navigate])

  // Optional: Prevent rendering children if no token
  if (!token) {
    return null // or a loading spinner while redirecting
  }

  return children
}