"use client"
import { Loader2, ShieldCheck } from "lucide-react"

function ProcessingView() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in">
      <div className="relative mb-8">
        <Loader2 className="w-20 h-20 text-primary animate-spin stroke-[1.5]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <ShieldCheck className="w-8 h-8 text-accent animate-pulse" />
        </div>
      </div>

      <h2 className="text-3xl font-black text-gray-900 mb-2">
        Procesando Solicitud
      </h2>
      <p className="text-gray-500 max-w-xs mx-auto text-lg">
        Estamos validando tu transacción de forma segura. No cierres esta
        ventana.
      </p>

      <div className="mt-10 flex gap-2">
        <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
      </div>
    </div>
  )
}

export default ProcessingView
