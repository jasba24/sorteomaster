"use client"
import React from "react"
import { UserProfile } from "@/types/types"
import { Ticket, User, Phone, LogOut } from "lucide-react"

interface Props {
  profile: UserProfile
  onLogout: () => void
}

function ProfileView({ profile, onLogout }: Props) {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center">
          <User className="w-12 h-12 text-primary" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-black text-gray-900">
            {profile.firstName}
          </h2>
          <p className="text-gray-500">{profile.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <span className="flex items-center gap-1 text-xs font-bold bg-gray-100 px-3 py-1 rounded-full text-gray-500">
              <Ticket className="w-3 h-3" /> CC: {profile.idNumber}
            </span>
            <span className="flex items-center gap-1 text-xs font-bold bg-gray-100 px-3 py-1 rounded-full text-gray-500">
              <Phone className="w-3 h-3" /> {profile.phone}
            </span>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="p-4 text-red-400 hover:bg-red-50 rounded-2xl transition-colors"
        >
          <LogOut className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-black ml-2 text-gray-800">
          Mis Boletas Compradas
        </h3>
        
        <div className="bg-gray-100 border-2 border-dashed border-gray-200 rounded-4xl py-20 text-center">
          <p className="text-gray-400 font-medium">
            Aún no tienes boletas registradas.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProfileView
