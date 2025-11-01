import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import bcrypt from "bcryptjs"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // For development, allow these test credentials
        const testUsers = [
          {
            email: "admin@agiledge.com",
            password: "password",
            id: "1",
            name: "Admin User",
            role: "AGILE_MASTER",
          },
          {
            email: "employee@agiledge.com", 
            password: "password",
            id: "2",
            name: "Employee User",
            role: "EMPLOYEE",
          },
          {
            email: "master@agiledge.com",
            password: "demo123",
            id: "3", 
            name: "Agile Master",
            role: "AGILE_MASTER",
          },
          {
            email: "employee@agiledge.com",
            password: "demo123",
            id: "4",
            name: "Demo Employee", 
            role: "EMPLOYEE",
          }
        ]

        const testUser = testUsers.find(user => 
          user.email === credentials.email && user.password === credentials.password
        )

        if (testUser) {
          return {
            id: testUser.id,
            email: testUser.email,
            name: testUser.name,
            role: testUser.role,
          }
        }

        return null
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    })
  ],
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token && token.sub) {
        session.user.id = token.sub
        session.user.role = token.role
      }
      return session
    }
  },
  pages: {
    signIn: "/login"
  }
})

export { handler as GET, handler as POST } 