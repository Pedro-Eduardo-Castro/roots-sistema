import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        if (
          credentials.email === process.env.ADMIN_EMAIL &&
          credentials.password === process.env.ADMIN_PASSWORD
        ) {
          return { id: "1", name: "Administrador", email: process.env.ADMIN_EMAIL }
        }
        if (
          credentials.email === process.env.TEST_EMAIL &&
          credentials.password === process.env.TEST_PASSWORD
        ) {
          return { id: "2", name: "Visitante Teste", email: process.env.TEST_EMAIL }
        }
        return null
      },
    }),
  ],
  pages: {
    signIn: "/signin",
  }
})