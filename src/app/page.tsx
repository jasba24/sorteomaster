"use client"

import { useEffect } from "react"

import { ShieldCheck } from "lucide-react"

import AuthView from "@/views/AuthView"
import SelectingView from "@/views/SelectingView"
import SuccessView from "../views/SuccessView"
import CheckoutView from "@/views/PaymentMethodView"
import ProcessingView from "@/views/ProcessingView"
import ProfileView from "@/views/ProfileView"

import CompleteProfileModal from "@/components/CompleteProfileModal"
import Navbar from "./../components/ui/Navbar"
import { useSorteoHandlers } from "@/hooks/useSorteoHandlers"
import type { UserProfile } from "@/types/types"

const TICKET_PRICE = 10000

export default function Home() {
  const {
    user,
    state,
    setState,
    handleCompleteData,
    handleGoToCheckout,
    handleLoginAndContinue,
    handlePaymentMethodSelect,
    handleReset,
    handleSelectCombo,
    handlerRegister,
    handleLogout,
  } = useSorteoHandlers()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [state.status])

  const total = state.selectedQuantity * TICKET_PRICE

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar
        user={user}
        onReset={handleReset}
        onLogout={handleLogout}
        onNavigate={(s) => setState((p) => ({ ...p, status: s }))}
      />

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:py-10 space-y-8">
        {state.status === "processing" && <ProcessingView />}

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

        {state.status === "complete-profile" && (
          <CompleteProfileModal onComplete={handleCompleteData} />
        )}

        {state.status === "profile" && (
          <ProfileView
            profile={state.userData as UserProfile}
            onLogout={handleLogout}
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
