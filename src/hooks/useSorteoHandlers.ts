import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/useAuth"
import {
  UserData,
  SorteoState,
  type RegisterFormData,
  type UserProfile,
} from "../types/types"

import { processPurchase } from "../lib/purchaseService"
import {
  registerUser,
  syncUserProfile,
  updateUserProfile,
} from "@/lib/authServices"

export const useSorteoHandlers = () => {
  const [state, setState] = useState<SorteoState>({
    selectedQuantity: 0,
    userData: null,
    status: "selecting",
    purchaseRecord: null,
  })

  const { user, loginWithGoogle, logout } = useAuth()

  useEffect(() => {
    const recoverProfile = async () => {
      if (user && !state.userData) {
        const profile = (await syncUserProfile(user)) as UserProfile
        setState((prev) => ({ ...prev, userData: profile }))
      }
    }

    recoverProfile()
  }, [user])


  const handlerRegister = async (data: RegisterFormData) => {
    setState((prev) => ({ ...prev, status: "processing" }))

    try {
      const newUser = await registerUser(data)
      if (newUser) {
        setState((prev) => ({
          ...prev,
          userData: data,
          status: "checkout",
        }))
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error("Error en registro:", error)
      if (error.code === "auth/email-already-in-use") {
        alert("Este correo ya esta registrado. Intenta iniciar sesión")
      } else {
        alert("Error al crear la cuenta. Inténtalo de nuevo")
      }
      setState((prev) => ({ ...prev, status: "auth" }))
    }
  }

  const handleGoToCheckout = () => {
    if (!user) {
      setState((prev) => ({ ...prev, status: "auth" }))
    } else {
      setState((prev) => ({ ...prev, status: "checkout" }))
    }
  }

  const handleLoginAndContinue = async (provider: "google" | "facebook") => {
    try {
      const loggedUser = await loginWithGoogle()
      if (loggedUser) {
        const profile = await syncUserProfile(loggedUser)
        setState((prev) => ({ ...prev, userData: profile as UserProfile }))

        if (!profile.idNumber || !profile.phone) {
          setState((prev) => ({
            ...prev,
            status: "complete-profile",
          }))
        } else {
          setState((prev) => ({ ...prev, status: "checkout" }))
        }
      }
    } catch (error) {
      console.error("Error login social:", error)
    }
  }

  const handleCompleteData = async (data: {
    idNumber: string
    phone: string
  }) => {
    if (user) {
      await updateUserProfile(user.uid, data)
      setState((prev) => ({
        ...prev,
        userData: { ...prev.userData, ...data } as UserProfile,
        status: "checkout",
      }))
    }
  }

  const handleSelectCombo = (quantity: number) => {
    setState((prev) => ({ ...prev, selectedQuantity: quantity }))
  }

  /* const handleCheckoutSubmit = async (userData: UserData | RegisterFormData) => {
    if (!user) return

    setState((prev) => ({ ...prev, userData, status: "processing" }))

    try {
      // Llamada al servicio de Firebase
      const record = await processPurchase(
        user.uid,
        state.selectedQuantity,
        userData,
      )
      setState((prev) => ({
        ...prev,
        status: "success",
        purchaseRecord: record,
      }))
    } catch (error) {
      console.error("Error en la compra", error)
      alert("Hubo un problema procesando tu compra. Inténtalo de nuevo.")
      setState((prev) => ({ ...prev, status: "checkout" }))
    }
  } */

  const handlePaymentMethodSelect = async (method: string) => {
    if (!user) return

    setState((prev) => ({ ...prev, status: "processing" }))

    try {
      // Llamada al servicio de Firebase
      const record = await processPurchase(
        user.uid,
        state.selectedQuantity,
        state.userData as UserData,
      )
      setState((prev) => ({
        ...prev,
        status: "success",
        purchaseRecord: record,
      }))
    } catch (error) {
      console.error("Error en la compra", error)
      alert("Hubo un problema procesando tu compra. Inténtalo de nuevo.")
      setState((prev) => ({ ...prev, status: "checkout" }))
    }
  }

  const handleReset = () => {
    setState({
      selectedQuantity: 0,
      userData: null,
      status: "selecting",
      purchaseRecord: null,
    })
  }

  const handleLogout = async () => {
    await logout()
    handleReset()
  }

  return {
    handleCompleteData,
    handleGoToCheckout,
    handleLoginAndContinue,
    handlePaymentMethodSelect,
    handleReset,
    handleSelectCombo,
    handlerRegister,
    handleLogout,
    state,
    setState,
    user,
  }
}
