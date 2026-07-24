"use client"

import { Trash2 } from "lucide-react"
import { deletarVisitante } from "./actions"

export default function DeletarBotao({ id, nome }: { id: string, nome: string }) {
  const handleDelete = async () => {
    const confirmado = window.confirm(`Tem certeza que deseja excluir o(a) visitante "${nome}"?`)
    if (confirmado) {
      await deletarVisitante(id)
    }
  }

  return (
    <button 
      onClick={handleDelete}
      title="Excluir Visitante"
      className="text-gray-400 hover:text-red-600 bg-gray-50 hover:bg-red-50 p-2 rounded-xl transition cursor-pointer"
    >
      <Trash2 size={16} />
    </button>
  )
}