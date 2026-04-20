// ============ ProtectedRoute ============
import { Navigate } from 'react-router-dom'
import { store } from '../data/store'

export default function ProtectedRoute({ children }) {
  return store.isLoggedIn() ? children : <Navigate to="/admin/login" replace />
}
