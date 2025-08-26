import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      orcidId?: string;
    } & DefaultSession["user"]
  }

  interface User {
    orcidId?: string;
  }
}
