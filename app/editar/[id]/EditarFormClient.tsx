"use client"

import { useState } from "react"
import { atualizarVisitante } from "../../actions"
import Link from "next/link"
import { ArrowLeft, Edit3 } from "lucide-react"

export default function EditarFormClient({ visitante }: { visitante: any }) {
  const [telefone, setTelefone] = useState(visitante.telefone || "")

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

  const atualizarComId = atualizarVisitante.bind(null, visitante.id)

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-8 border-b pb-4 border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-2.5 rounded-xl text-amber-600">
              <Edit3 size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Editar Visitante</h1>
          </div>
          <Link 
            href="/" 
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition bg-gray-100 hover:bg-blue-50 px-3.5 py-2 rounded-xl"
          >
            <ArrowLeft size={16} /> Voltar
          </Link>
        </div>

        {/* Formulário */}
        <form action={atualizarComId} className="space-y-5">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1.5">Nome Completo *</label>
              <input 
                name="nome" 
                id="nome"
                type="text"
                defaultValue={visitante.nome}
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
              <label htmlFor="setor" className="block text-sm font-medium text-gray-700 mb-1.5">Setor de Interesse *</label>
              <input 
                name="setor" 
                id="setor"
                type="text"
                defaultValue={visitante.setor}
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
                defaultValue={visitante.dataVisita || ""}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="membroTrouxe" className="block text-sm font-medium text-gray-700 mb-1.5">Membro que o trouxe</label>
              <input 
                name="membroTrouxe" 
                id="membroTrouxe"
                type="text"
                defaultValue={visitante.membroTrouxe || ""}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800"
              />
            </div>

            <div>
              <label htmlFor="comoConheceu" className="block text-sm font-medium text-gray-700 mb-1.5">Como conheceu a igreja</label>
              <input 
                name="comoConheceu" 
                id="comoConheceu"
                type="text"
                defaultValue={visitante.comoConheceu || ""}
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
              defaultValue={visitante.pedidoOracao || ""}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-gray-800 resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 px-6 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow cursor-pointer text-lg mt-4"
          >
             <Edit3 size={20} />
             Salvar Alterações
          </button>
        </form>

      </div>
    </main>
  )
}