import NextAuth from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";

/**
 * Platform Authentication Endpoints (Identity Verification & Session Management)
 */
const identityManager = NextAuth(authenticationOptions);

export { identityManager as GET, identityManager as POST };
