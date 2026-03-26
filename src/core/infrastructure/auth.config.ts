import type { NextAuthOptions, Session, User as NextAuthUser } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { connectToDatabase } from "./db.connection";
import Account from "../models/Account";

/**
 * Authentication configuration and callback orchestration.
 */
export const authenticationOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        try {
          await connectToDatabase();
          
          const identity = await Account.findOne({ emailAddress: user.email });

          if (!identity) {
            await Account.create({
              fullName: user.name ?? "Anonymous",
              emailAddress: user.email,
              photoUrl: user.image ?? undefined,
              authProvider: "google",
              externalId: account.providerAccountId,
            });
            console.debug("Provisioned new account for:", user.email);
          }
          return true;
        } catch (err) {
          console.error("Authentication registration failure:", err);
          return false;
        }
      }
      return true;
    },
    async session({ session }) {
      if (session.user?.email) {
        try {
          await connectToDatabase();
          const identity = await Account.findOne({ emailAddress: session.user.email });
          if (identity) {
            session.user.id = identity._id.toString();
          }
        } catch (err) {
          console.error("Identity lookup failure in session:", err);
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback_secret_not_for_prod",
  debug: false,
};

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
  }
}
