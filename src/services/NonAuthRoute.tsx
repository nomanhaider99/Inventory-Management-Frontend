import { Navigate } from "react-router-dom"
import { useAuthStore } from "@/services/auth"
import type { JSX } from "react"

function NonAuthRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuthStore();

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default NonAuthRoute
