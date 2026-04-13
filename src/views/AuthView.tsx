import type { RegisterFormData } from "@/types/types"
import RegisterForm from "@/components/sorteo/RegisterForm"
import { ArrowLeft } from "lucide-react"

interface Props {
  onBack: () => void
  onSocialLogin: (provider: "google" | "facebook") => void
  onManualRegister: (data: RegisterFormData) => void
}

function LoginView({ onSocialLogin, onBack, onManualRegister }: Props) {
  return (
    <div className="max-w-120 mx-auto bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 text-center animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-primary
        font-bold mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Volver a los combos
      </button>

      <RegisterForm
        onSubmit={onManualRegister}
        onSocialLogin={onSocialLogin}
        onBack={onBack}
      />
    </div>
  )
}

export default LoginView
