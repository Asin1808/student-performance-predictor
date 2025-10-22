import { Navigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function ProtectedRoute({ children, roles }) {
  const location = useLocation()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : null

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (roles && roles.length > 0 && role && !roles.includes(role)) {
    toast.error('Unauthorized')
    // Redirect to a role-specific dashboard if available
    const fallback = role === 'Admin' ? '/dashboard/admin' : role === 'Teacher' ? '/dashboard/teacher' : '/dashboard/student'
    return <Navigate to={fallback} replace />
  }

  return children
}
