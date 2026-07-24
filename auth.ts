import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        // LOGIN FIXO PARA TESTE: admin@igreja.com / 123456
        if (credentials.email === "admin@igreja.com" && credentials.password === "@Sara2026") {
          return { id: "1", name: "Administrador", email: "admin@igreja.com" }
        }
        return null
      },
    }),
  ],
  pages: {
    signIn: "/signin",
  }
})