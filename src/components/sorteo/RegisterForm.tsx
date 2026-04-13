"use client"

import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import type { RegisterFormData } from "../../types/types"
import { User, Mail, CreditCard, Phone, Lock } from "lucide-react"
import Image from "next/image"

const schema = z.object({
  firstName: z.string().min(2, "Nombre requerido"),
  idNumber: z.string().min(6, "Cédula inválida"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Celular inválido"),
  password: z.string().min(6, "la contraseña debe tener al menos 6 caracteres"),
})

interface Props {
  onSocialLogin: (provider: "google" | "facebook") => void
  onSubmit: (data: RegisterFormData) => void
  onBack: () => void
}

const RegisterForm: React.FC<Props> = ({ onSubmit, onBack, onSocialLogin }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-2">Crea tu cuenta</h2>
      <p className="text-gray-500 mb-8 text-sm">
        Para asegurar tus boletas y procesar el pago
      </p>

      {/* Botones de Redes Sociales */}
      <div className="grid grid-cols-1 md:grid-cols2 gap-4 mb-8">
        <button
          onClick={() => onSocialLogin("google")}
          className="flex items-center justify-center gap-2 py-3 border-2 border-gray-100 rounded-2xl hover:bg-gray-50 transition-all font-bold text-sm"
        >
          <Image
            src="https://www.google.com/favicon.ico"
            alt="Google icon"
            width={18}
            height={18}
          />
          Google
        </button>
        <button
          onClick={() => onSocialLogin("facebook")}
          className="flex items-center justify-center gap-2 py-3 bg-[#1877F2] text-white rounded-2xl hover:opacity-90 transition-all font-bold text-sm"
        >
          <Image
            src="https://facebook.com/favicon.ico"
            alt="Facebook icon"
            width={18}
            height={18}
          />
          Facebook
        </button>
      </div>

      <div className="relative mb-8 text-center">
        <hr className="border-gray-100" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
          O regístrate con email
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
            Nombre Completo
          </label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              {...register("firstName")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
              placeholder="Juan Pérez"
            />
          </div>
          {errors.firstName && (
            <span className="text-red-500 text-xs">
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
            Cédula
          </label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              {...register("idNumber")}
              onInput={(e) =>
                (e.currentTarget.value = e.currentTarget.value.replace(
                  /\D/g,
                  "",
                ))
              }
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
              placeholder="123456789"
            />
          </div>
          {errors.idNumber && (
            <span className="text-red-500 text-xs">
              {errors.idNumber.message}
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
            Correo Electrónico
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              type="email"
              {...register("email")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
              placeholder="juan@ejemplo.com"
            />
          </div>
          {errors.email && (
            <span className="text-red-500 text-xs">{errors.email.message}</span>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
            Celular
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              type="tel"
              {...register("phone")}
              onInput={(e) =>
                (e.currentTarget.value = e.currentTarget.value.replace(
                  /\D/g,
                  "",
                ))
              }
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none transition-colors"
              placeholder="3001234567"
            />
          </div>
          {errors.phone && (
            <span className="text-red-500 text-xs">{errors.phone.message}</span>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-gray-400 uppercase ml-1">
            Contraseña
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              type="password"
              {...register("password")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none text-sm"
              placeholder="******"
            />
          </div>
        </div>

        <div className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 md:flex-none px-6 py-3 font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-colors"
            >
              Atrás
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 md:flex-none bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              {isSubmitting ? "Creando cuenta" : "Registrarme y continuar"}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default RegisterForm
