// // lib/auth-min.ts
// import { getServerSession, type NextAuthOptions } from "next-auth";
// import GitHubProvider from "next-auth/providers/github";

// export const authOptions: NextAuthOptions = {
//   providers: [
//     GitHubProvider({
//       clientId: process.env.GITHUB_ID!,
//       clientSecret: process.env.GITHUB_SECRET!,
//     }),
//   ],
//   session: { strategy: "jwt" },
//   callbacks: {
//     async jwt({ token, account }) {
//       // Stamp a stable owner key for DB scoping
//       if (account?.provider && account?.providerAccountId) {
//         (token as any).owner = `${account.provider}:${account.providerAccountId}`;
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       (session as any).owner = (token as any).owner ?? null;
//       return session;
//     },
//   },
// };

// export async function requireOwner() {
//   const session = await getServerSession(authOptions);
//   const owner = (session as any)?.owner as string | undefined;
//   if (!owner) throw new Error("UNAUTHORIZED");
//   return owner;
// }
