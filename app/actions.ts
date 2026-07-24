'use server'

import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

const prisma = new PrismaClient()

export async function cadastrarVisitante(formData: FormData) {
  const nome = formData.get("nome") as string
  const setor = formData.get("setor") as string
  const telefone = formData.get("telefone") as string
  const membroTrouxe = formData.get("membroTrouxe") as string
  const dataVisita = formData.get("dataVisita") as string
  const comoConheceu = formData.get("comoConheceu") as string
  const pedidoOracao = formData.get("pedidoOracao") as string

  await prisma.visitante.create({
    data: {
      nome,
      setor,
      telefone,
      membroTrouxe,
      dataVisita,
      comoConheceu,
      pedidoOracao,
    },
  })

  revalidatePath("/")
  redirect("/")
}

export async function atualizarVisitante(id: string, formData: FormData) {
  const nome = formData.get("nome") as string
  const setor = formData.get("setor") as string
  const telefone = formData.get("telefone") as string
  const membroTrouxe = formData.get("membroTrouxe") as string
  const dataVisita = formData.get("dataVisita") as string
  const comoConheceu = formData.get("comoConheceu") as string
  const pedidoOracao = formData.get("pedidoOracao") as string

  await prisma.visitante.update({
    where: { id },
    data: {
      nome,
      setor,
      telefone,
      membroTrouxe,
      dataVisita,
      comoConheceu,
      pedidoOracao,
    },
  })

  revalidatePath("/")
  redirect("/")
}

export async function deletarVisitante(id: string) {
  await prisma.visitante.delete({
    where: { id },
  })

  revalidatePath("/")
}