import { PrismaClient } from "@prisma/client"
import EditarFormClient from "./EditarFormClient"

const prisma = new PrismaClient()

export default async function EditarPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const visitante = await prisma.visitante.findUnique({
    where: { id: resolvedParams.id }
  })

  if (!visitante) {
    return <div className="p-8 text-center text-gray-600">Visitante não encontrado.</div>
  }

  return <EditarFormClient visitante={visitante} />
}