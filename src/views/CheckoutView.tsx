import CheckoutForm from "@/components/sorteo/CheckoutForm"
import { UserData } from "@/types/types"
import { ArrowLeft } from "lucide-react"

interface Props {
  total: number
  onSubmit: (data: UserData) => void
  onBack: () => void
}

function CheckoutView({ total, onSubmit, onBack }: Props) {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-primary font-bold mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Volver a seleccionar
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-primary p-8 text-white text-center">
          <h2 className="text-2xl font-black">Información de Pago</h2>
          <p className="opacity-80">
            Completa tus datos para registrar tus boletas
          </p>
        </div>
        <div className="p-8">
          <CheckoutForm total={total} onSubmit={onSubmit} onBack={onBack} />
        </div>
      </div>
    </div>
  )
}

export default CheckoutView