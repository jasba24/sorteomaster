import DigitalTicket from "@/components/sorteo/DigitalTicket"
import { PurchaseRecord } from "@/types/types"
import { CheckCircle2, Download } from "lucide-react"

interface Props {
  record: PurchaseRecord
  onReset: () => void
}

export default function SuccessView({ record, onReset }: Props) {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-4xl font-black text-gray-900">¡Compra Exitosa!</h2>
        <p className="text-gray-500 max-w-md mx-auto">
          Tus números han sido registrados oficialmente. Hemos enviado una copia
          a <strong>{record.userData.email}</strong>.
        </p>
      </div>

      <DigitalTicket record={record} onReset={onReset} />

      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <button className="flex items-center justify-center gap-2 bg-white border-2 border-gray-200 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
          <Download className="w-5 h-5" /> Descargar PDF
        </button>
        <button
          onClick={onReset}
          className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-primary/90 transition-all"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  )
}
