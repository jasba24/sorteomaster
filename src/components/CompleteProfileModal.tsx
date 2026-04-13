"use client"
import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CreditCard, Phone, ShieldCheck } from "lucide-react"

interface Props {
  onComplete: (data: { idNumber: string; phone: string }) => void
}

const schema = z.object({
  idNumber: z.string().min(6, "Cédula requerida"),
  phone: z.string().min(10, "Celular requerido"),
})

function CompleteProfileModal({ onComplete }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-scale-in">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-black">Datos Requeridos</h2>
          <p className="text-gray-500 text-sm">
            Para legalizar tus boletas necesitamos tu identificación.
          </p>
        </div>

        <form onSubmit={handleSubmit(onComplete)} className="space-y-4">
          <div className="relative">
            <CreditCard className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              {...register("idNumber")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100"
              placeholder="Número de Cédula"
            />
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              {...register("phone")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100"
              placeholder="Número de Celular"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white py-4 rounded-xl font-bold"
          >
            GUARDAR Y CONTINUAR
          </button>
        </form>
      </div>
    </div>
  )
}

export default CompleteProfileModal
