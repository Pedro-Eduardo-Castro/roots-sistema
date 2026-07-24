import { auth, signOut } from "@/auth"
import { PrismaClient } from "@prisma/client"
import { LogOut, UserPlus, Users, Phone, UserCheck, Heart, Search } from "lucide-react"
import Link from "next/link"
import DeletarBotao from "./DeletarBotao"

const prisma = new PrismaClient()

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ busca?: string }>
}) {
  const session = await auth()
  
  const params = await searchParams
  const termoBusca = params.busca || ""
  const visitantes = await prisma.visitante.findMany({
    where: termoBusca ? {
      OR: [
        { nome: { contains: termoBusca, mode: 'insensitive' } },
        { setor: { contains: termoBusca, mode: 'insensitive' } },
        { telefone: { contains: termoBusca, mode: 'insensitive' } },
      ],
    } : undefined,
    orderBy: { createdAt: 'desc' }
  })

  if (!session) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-6 relative bg-black">
        <div className="absolute inset-0 z-0 block md:hidden bg-[url('/imagens/roots-bg-mobile.png')] bg-cover bg-center bg-no-repeat" />
        <div className="absolute inset-0 z-0 hidden md:block bg-[url('/imagens/roots-bg-full.png')] bg-[length:100%_100%] bg-center bg-no-repeat" />
        <div className="absolute inset-0 z-0 bg-black/40 backdrop-blur-[2px]" />

        <div className="relative z-10 bg-white/95 p-10 rounded-3xl shadow-2xl border border-white/20 text-center w-full max-w-md backdrop-blur-md">
          <div className="bg-blue-100 p-3 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-inner">
            <img src="/imagens/roots-icon.png" alt="Logo Roots" className="w-full h-full object-contain" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Roots</h1>
          <p className="text-gray-600 mb-10 text-lg">
            Sistema de Controle de Visitantes<br/> Faça login para continuar
          </p>
          
          <form action={async () => { "use server"; await import("@/auth").then(m => m.signIn()) }} className="w-full">
            <button type="submit" className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl text-lg transition duration-200 shadow-md hover:shadow-lg cursor-pointer">
              Entrar no Sistema
            </button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-12">
      <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-blue-100 p-2 rounded-xl flex items-center justify-center">
               <img src="/imagens/roots-icon.png" alt="Logo Roots" className="w-6 h-6 object-contain" />
             </div>
             <h1 className="text-xl font-bold text-gray-900">Roots</h1>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/cadastrar"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition shadow-sm text-sm cursor-pointer"
            >
              <UserPlus size={18} /> Novo Visitante
            </Link>

            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200">
              {session.user?.image && (
                <img src={session.user.image} alt="Avatar" className="w-8 h-8 rounded-full border border-gray-300" />
              )}
              <span className="text-sm font-medium text-gray-800 hidden sm:inline">{session.user?.name}</span>
              
              <form action={async () => { "use server"; await signOut() }}>
                <button type="submit" title="Sair" className="text-gray-500 hover:text-red-600 transition cursor-pointer p-1">
                   <LogOut size={18} />
                </button>
              </form>
            </div>
          </div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto p-6 md:p-8 mt-6">
        <section className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-gray-100">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b pb-4 border-gray-100">
             <div>
               <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Visitantes Cadastrados</h2>
               <span className="text-xs text-gray-500 mt-0.5 block">
                 {visitantes.length} {visitantes.length === 1 ? 'encontrado' : 'encontrados'}
               </span>
             </div>

             <form method="GET" className="relative w-full md:w-80">
               <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                 <Search size={18} />
               </span>
               <input 
                 type="text" 
                 name="busca"
                 defaultValue={termoBusca}
                 placeholder="Pesquisar por nome, setor..."
                 className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition text-sm text-gray-800"
               />
             </form>
          </div>
          
          {visitantes.length === 0 ? (
            <div className="text-center py-16 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                <Users size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-lg font-medium text-gray-600">Nenhum visitante encontrado.</p>
                <p className="text-sm mt-1 text-gray-400 mb-6">Tente buscar por outro termo ou cadastre um novo visitante.</p>
                {termoBusca ? (
                  <Link href="/" className="inline-block bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-semibold text-sm hover:bg-gray-300 transition">
                    Limpar Busca
                  </Link>
                ) : (
                  <Link href="/cadastrar" className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition">
                    <UserPlus size={16} /> Cadastrar Agora
                  </Link>
                )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visitantes.map((v) => (
                <article key={v.id} className="bg-white p-5 rounded-2xl border border-gray-200/80 hover:border-blue-200 hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{v.nome}</h3>
                    
                    <div className="space-y-1.5 text-xs text-gray-600 mb-4">
                      {v.telefone && (
                        <p className="flex items-center gap-1.5 text-gray-700">
                          <Phone size={14} className="text-emerald-600" /> {v.telefone}
                        </p>
                      )}
                      
                      <p className="bg-gray-100 px-2.5 py-1 rounded-md inline-block font-medium">
                        Setor: <strong className='text-gray-800'>{v.setor}</strong>
                      </p>

                      {v.membroTrouxe && (
                        <p className="flex items-center gap-1.5 text-gray-600">
                          <UserCheck size={14} className="text-blue-600" /> Com quem veio: {v.membroTrouxe}
                        </p>
                      )}

                      {v.comoConheceu && (
                        <p className="text-gray-500">Como conheceu: {v.comoConheceu}</p>
                      )}

                      {v.pedidoOracao && (
                        <div className="mt-3 p-3 bg-rose-50/60 border border-rose-100 rounded-xl text-rose-900 flex items-start gap-2">
                          <Heart size={14} className="text-rose-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold block text-[10px] uppercase text-rose-700 mb-0.5">Pedido de Oração</span>
                            <span className="italic">"{v.pedidoOracao}"</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3 mt-4 border-gray-100 text-xs">
                     <time className="text-gray-400">{new Date(v.createdAt).toLocaleDateString('pt-BR')}</time>
                     
                     <div className="flex items-center gap-2">
                       <Link 
                         href={`/editar/${v.id}`}
                         className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition"
                       >
                         Editar
                       </Link>

                       <DeletarBotao id={v.id} nome={v.nome} />
                     </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}