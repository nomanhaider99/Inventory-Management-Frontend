import { Navigate } from "react-router-dom"
import { useAuthStore } from "@/services/auth"
import type { JSX } from "react"

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to="/signin" replace />
  }

  return children
}

export default ProtectedRoute
