"use client"

import React, { useState, useEffect } from "react"
import { UserData, SorteoState, type RegisterFormData } from "../types/types"
import { Ticket, ShieldCheck } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import AuthView from "@/views/AuthView"
import SelectingView from "@/views/SelectingView"
import SuccessView from "../views/SuccessView"
import CheckoutView from "@/views/PaymentMethodView"
import { processPurchase } from "../lib/purchaseService"

const TICKET_PRICE = 10000

export default function Home() {
  const [state, setState] = useState<SorteoState>({
    selectedQuantity: 0,
    userData: null,
    status: "selecting",
    purchaseRecord: null,
  })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [state.status])

  const { user, loginWithGoogle, loading: authLoading } = useAuth()

  const handlerRegister = async (data: RegisterFormData) => {
    setState((prev) => ({ ...prev, status: "checkout" }))
  }

  const handleGoToCheckout = () => {
    if (!user) {
      setState((prev) => ({ ...prev, status: "auth" }))
    } else {
      setState((prev) => ({ ...prev, status: "checkout" }))
    }
  }

  const handleLoginAndContinue = async () => {
    const loggedUser = await loginWithGoogle()
    if (loggedUser) {
      setState((prev) => ({ ...prev, status: "checkout" }))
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

  const total = state.selectedQuantity * TICKET_PRICE

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="h-16 bg-white border-b flex items-center sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 w-full flex justify-between items-center">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={handleReset}
          >
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <Ticket className="w-6 h-6" />
            </div>
            <span className="text-xl font-black">
              Sorteo<span className="text-accent">Master</span>
            </span>
          </div>
          <button className="text-sm font-bold text-primary hover:underline">
            Sorteos Activos
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:py-10 space-y-8">
        {state.status === "selecting" && (
          <SelectingView
            state={state}
            onNext={handleGoToCheckout}
            onSelect={handleSelectCombo}
          />
        )}

        {state.status === "auth" && (
          <AuthView
            onBack={() => setState((p) => ({ ...p, status: "selecting" }))}
            onManualRegister={handlerRegister}
            onSocialLogin={handleLoginAndContinue}
          />
        )}

        {state.status === "checkout" && (
          <CheckoutView total={total} onSelect={handlePaymentMethodSelect} />
        )}

        {state.status === "success" && state.purchaseRecord && (
          <SuccessView record={state.purchaseRecord} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-white border-t py-12 px-4 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="text-xl font-black">
            Sorteo<span className="text-accent">Master</span>
          </div>
          <p className="text-sm text-gray-400 font-medium">
            © 2026 SorteoMaster. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 border flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-gray-300" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
