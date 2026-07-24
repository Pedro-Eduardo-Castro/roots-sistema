"use client"

import { useState } from "react"
import { cadastrarVisitante } from "../actions"
import Link from "next/link"
import { UserPlus, ArrowLeft } from "lucide-react"

export default function CadastrarPage() {
  const [telefone, setTelefone] = useState("")

  const handleTelefoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length > 11) value = value.slice(0, 11)

    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`
    } else if (value.length > 0) {
      value = `(${value}`
    }

    setTelefone(value)
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
        
        <div className="flex items-center justify-between mb-8 border-b pb-4 border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
              <UserPlus size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Novo Cadastro de Visitante</h1>
          </div>
          <Link 
            href="/" 
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition bg-gray-100 hover:bg-blue-50 px-3.5 py-2 rounded-xl"
          >
            <ArrowLeft size={16} /> Voltar
          </Link>
        </div>

        <form action={cadastrarVisitante} className="space-y-5">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1.5">Nome e Sobrenome</label>
              <input 
                name="nome" 
                id="nome"
                type="text"
                placeholder="Ex: Maria Souza" 
                required 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>

            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-1.5">Telefone (WhatsApp)</label>
              <input 
                name="telefone" 
                id="telefone"
                type="text"
                value={telefone}
                onChange={handleTelefoneChange}
                placeholder="(61) 99999-9999" 
                maxLength={15}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="setor" className="block text-sm font-medium text-gray-700 mb-1.5">Setor - Endereço</label>
              <input 
                name="setor" 
                id="setor"
                type="text"
                placeholder="Ex: Setor 2, Pérola..." 
                required 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>

            <div>
              <label htmlFor="dataVisita" className="block text-sm font-medium text-gray-700 mb-1.5">Data da Visita</label>
              <input 
                name="dataVisita" 
                id="dataVisita"
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="membroTrouxe" className="block text-sm font-medium text-gray-700 mb-1.5">Membro Que o Trouxe</label>
              <input 
                name="membroTrouxe" 
                id="membroTrouxe"
                type="text"
                placeholder="Nome do membro" 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>

            <div>
              <label htmlFor="comoConheceu" className="block text-sm font-medium text-gray-700 mb-1.5">Como Conheceu a Igreja</label>
              <input 
                name="comoConheceu" 
                id="comoConheceu"
                type="text"
                placeholder="Ex: Instagram, Indicação..." 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pedidoOracao" className="block text-sm font-medium text-gray-700 mb-1.5">Pedido de Oração</label>
            <textarea 
              name="pedidoOracao" 
              id="pedidoOracao"
              rows={3}
              placeholder="Descreva o pedido de oração se houver..." 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800 resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow cursor-pointer text-lg mt-4"
          >
             <UserPlus size={20} />
             Salvar Cadastro
          </button>
        </form>

      </div>
    </main>
  )
}