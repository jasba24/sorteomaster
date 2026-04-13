"use client"
import { useState } from "react"
import { Ticket, User, Menu, X, LogOut } from "lucide-react"
import { User as FirebaseUser } from "firebase/auth"

interface Props {
  user: FirebaseUser | null
  onReset: () => void
  onLogout: () => void
  onNavigate: (
    status:
      | "profile"
      | "selecting"
      | "auth"
      | "checkout"
      | "processing"
      | "success"
      | "complete-profile",
  ) => void
}

export default function Navbar({ user, onReset, onNavigate, onLogout }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { label: "Sorteos Activos", action: () => onNavigate("selecting") },
    { label: "Cómo Jugar", action: () => console.log("instrucciones") },
  ]

  return (
    <nav className="h-20 bg-white border-b flex items-center sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 w-full flex justify-between items-center">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={onReset}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Ticket className="w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tight">
            Sorteo<span className="text-accent">Master</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="text-sm font-bold text-gray-500 hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}

          {user ? (
            <>
              <button
                onClick={() => onNavigate("profile")}
                className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-4 py-2 rounded-full hover:bg-white transition-all shadow-sm"
              >
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                  {user.email?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-bold text-gray-700">
                  Mi Perfil
                </span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 text-red-500 font-bold text-sm ml-4 p-2 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Cerrar sesion</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => onNavigate("auth")}
              className="text-sm font-bold text-white bg-primary px-6 py-2.5 rounded-xl hover:opacity-90 transition-all shadow-md"
            >
              Iniciar Sesión
            </button>
          )}
        </div>

        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden fixed inset-0 top-20 bg-white z-50 p-6 flex flex-col gap-6">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                item.action()
                setIsOpen(false)
              }}
              className="text-left text-xl font-black text-gray-800 border-b pb-4"
            >
              {item.label}
            </button>
          ))}
          {!user && (
            <button
              onClick={() => {
                onNavigate("auth")
                setIsOpen(false)
              }}
              className="w-full bg-primary text-white py-4 rounded-2xl font-black"
            >
              Iniciar Sesión
            </button>
          )}
        </div>
      )}
    </nav>
  )
}
