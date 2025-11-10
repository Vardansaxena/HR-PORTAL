import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getToken, getUser } from '../utils/auth.js'

export default function ProtectedRoute({ allowedRoles }) {
  const token = getToken()
  const user = getUser()
  const location = useLocation()
  if (!token || !user) return <Navigate to="/" state={{ from: location }} replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />
  return <Outlet />
}
