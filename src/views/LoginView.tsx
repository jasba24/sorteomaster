"use client"
import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Mail, Lock, ArrowRight, Facebook } from "lucide-react"
import Image from "next/image"

const schema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
})

interface Props {
  onLogin: (data: { email: string; password: string }) => void
  onSocialLogin: (provider: "google" | "facebook") => void
  onToggleView: () => void
}

function LoginView({ onLogin, onSocialLogin, onToggleView }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })

  return (
    <div className="max-w-md mx-auto bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-gray-900">Bienvenido</h2>
        <p className="text-gray-500">Ingresa para gestionar tus boletas</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => onSocialLogin("google")}
          className="flex items-center justify-center gap-2 py-3 border-2 border-gray-100 rounded-2xl hover:bg-gray-50 transition-all font-bold text-xs"
        >
          <Image
            src="https://google.com/favicon.ico"
            alt="Google icon"
            width={16}
            height={16}
          />{" "}
          Google
        </button>
        <button
          onClick={() => onSocialLogin("facebook")}
          className="flex items-center justify-center gap-2 py-3 bg-[#1877F2] text-white rounded-2xl hover:opacity-90 transition-all font-bold text-xs"
        >
          <Facebook className="w-4 h-4" /> Facebook
        </button>
      </div>
      <form onSubmit={handleSubmit(onLogin)} className="space-y-4">
        <div className="space-y-1">
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              type="email"
              {...register("email")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary outline-none text-sm"
              placeholder="Correo electrónico"
            />
          </div>
          {errors.email && (
            <span className="text-red-500 text-[10px] ml-2">
              {errors.email.message as string}
            </span>
          )}
        </div>

        <div className="space-y-1">
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-300" />
            <input
              type="password"
              {...register("password")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary outline-none text-sm"
              placeholder="Contraseña"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
          ENTRAR <ArrowRight className="w-5 h-5" />
        </button>
      </form>

      <p className="text-center mt-8 text-sm text-gray-500">
        ¿No tienes cuenta?{" "}
        <button
          onClick={onToggleView}
          className="text-primary font-bold hover:underline"
        >
          Regístrate aquí
        </button>
      </p>
    </div>
  )
}

export default LoginView
