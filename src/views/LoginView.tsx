import { Button } from "@/components/ui/button"
import { LogIn, ShieldCheck } from "lucide-react"
import Image from "next/image"

interface Props {
  onLogin: () => void
  isLoading: boolean
}

function LoginView({ onLogin, isLoading }: Props) {
  return (
    <div className="max-w-md mx-auto bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 text-center animate-fade-in">
      <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <LogIn className="w-10 h-10 text-primary" />
      </div>

      <h2 className="text-3xl font-black text-gray-900 mb-4">¡Casi listo!</h2>
      <p className="text-gray-500 mb-8">
        Para asegurar tus números y cumplir con las normas de sorteos,
        necesitamos verificar tu identidad.
      </p>
      <Button
        onClick={onLogin}
        disabled={isLoading}
        className="w-full h-14 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 rounded-2xl flex gap-3 font-bold text-lg transition-all shadow-sm"
      >
        <Image
          src="https://www.google.com/favicon.ico"
          width={20}
          height={20}
          className="w-5 h-5"
          alt="Google"
        />
        {isLoading ? "Cargando..." : "Continuar con Google"}
      </Button>

      <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
        <ShieldCheck className="w-4 h-4 text-green-500" />
        Tus datos están protegidos por Firebase
      </div>
    </div>
  )
}

export default LoginView
