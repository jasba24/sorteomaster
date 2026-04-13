import { useState, useEffect } from "react"
import { auth, googleProvider } from "@/lib/firebase"
import {
  User,
  onAuthStateChanged,
  signOut,
  signInWithPopup,
} from "firebase/auth"

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      return result.user
    } catch (error) {
      console.error("Error en login:", error)
    }
  }

  const logout = async () => await signOut(auth)

  return { user, loading, loginWithGoogle, logout }
}
