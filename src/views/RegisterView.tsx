import RegisterForm from "@/components/sorteo/RegisterForm";
import type { RegisterFormData } from "@/types/types"
import { ArrowLeft } from 'lucide-react';

interface Props {
  onRegister: (data: RegisterFormData) => void
  onSocialLogin: (provider: "google" | "facebook") => void
  onBack: () => void
}

function RegisterView({ onRegister, onSocialLogin, onBack }: Props) {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-primary font-bold mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Volver
      </button>

      <RegisterForm
        onSubmit={onRegister}
        onSocialLogin={onSocialLogin}
        onBack={onBack}
      />
    </div>
  )
}

export default RegisterView
