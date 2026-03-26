import NextAuth from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";

/**
 * Platform Authentication Endpoints (Federated Identity & Session Orchestration)
 */
const platformAuthHandler = NextAuth(authenticationOptions);

export { platformAuthHandler as GET, platformAuthHandler as POST };
