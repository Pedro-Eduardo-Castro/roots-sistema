"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { LogIn, Eye, EyeOff } from "lucide-react"

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 relative bg-black">
      
      <div 
        className="absolute inset-0 z-0 block md:hidden
                   bg-[url('/imagens/roots-bg-mobile.png')] 
                   bg-cover bg-center bg-no-repeat" 
      />
      <div 
        className="absolute inset-0 z-0 hidden md:block
                   bg-[url('/imagens/roots-bg-full.png')] 
                   bg-[length:100%_100%] bg-center bg-no-repeat" 
      />

      <div className="absolute inset-0 z-0 bg-black/40 backdrop-blur-[2px]" />

      <div className="relative z-10 bg-white/95 p-10 rounded-3xl shadow-2xl border border-white/20 text-center w-full max-w-md backdrop-blur-md">
        
        <div className="bg-blue-100 p-3 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-inner">
          <img 
            src="/imagens/roots-icon.png" 
            alt="Logo Roots" 
            className="w-full h-full object-contain" 
          />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Roots</h1>
        <p className="text-gray-600 mb-8 text-sm">
          Sistema de Controle de Visitantes
        </p>

        <form onSubmit={async (e) => {
          e.preventDefault()
          const form = e.currentTarget
          const email = (form.elements.namedItem("email") as HTMLInputElement).value
          const password = (form.elements.namedItem("password") as HTMLInputElement).value

          await signIn("credentials", {
            email,
            password,
            callbackUrl: "/",
          })
        }} className="space-y-4 text-left">
          
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">
              E-mail
            </label>
            <input 
              name="email" 
              type="email" 
              placeholder="seu@email.com" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">
              Senha
            </label>
            <div className="relative">
              <input 
                name="password" 
                type={showPassword ? "text" : "password"}
                placeholder="••••••••" 
                required
                className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800 text-sm"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer p-1"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full mt-2 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-xl text-base transition duration-200 shadow-md hover:shadow-lg cursor-pointer"
          >
            <LogIn size={20} />
            Entrar
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-6">Autenticação segura</p>
      </div>
    </main>
  )
}