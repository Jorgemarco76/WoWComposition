import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github"
// import BattleNet from "next-auth/providers/battlenet";
// var BnetStrategy = require('passport-bnet').Strategy;
 
// export const { handlers, auth, signIn, signOut } = NextAuth({
//   providers: [BattleNet({
//     clientId: process.env.AUTH_BATTLENET_CLIENT_ID,
//     clientSecret: process.env.AUTH_BATTLENET_CLIENT_SECRET,
//     issuer: process.env.AUTH_BATTLENET_ISSUER,
//     callbackURL: "https://localhost:3000/auth/bnet/callback",
//     region: "eu"
//   })],

// });


 
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;
      const isProtected =
        pathname.startsWith("/app") || pathname.startsWith("/api/protected");
      if (isProtected) return isLoggedIn;
      return true;
    },
  },
});