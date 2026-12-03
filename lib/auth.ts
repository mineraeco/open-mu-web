import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcrypt";
import { prisma } from "./prisma";

// A comparable BCrypt cost for unknown and disabled accounts.
const missingAccountHash = "$2b$12$C6UzMDM.H6dfI/f/IKcEe.9/5kBcen42jbMiFrliPHDXLo7kSypkK";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      credentials: {
        username: { label: "Usuário", type: "text" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        const username = credentials?.username;
        const password = credentials?.password;
        if (!username || username.length > 10 || !password || password.length > 10) return null;

        const [account] = await prisma.$queryRaw<{
          Id: string;
          LoginName: string;
          PasswordHash: string;
        }[]>`
          SELECT "Id", "LoginName", "PasswordHash"
          FROM data."Account"
          WHERE "LoginName" = ${username} AND "State" = 0 AND NOT "IsBot" AND NOT "IsTemplate"
          LIMIT 1
        `;
        const matches = await compare(password, account?.PasswordHash || missingAccountHash);
        if (!account || !matches) return null;
        return { id: account.Id, username: account.LoginName, role: "USER" };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.username = user.username;
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.sub ?? "";
      session.user.username = String(token.username ?? "");
      session.user.role = "USER";
      return session;
    },
  },
};
