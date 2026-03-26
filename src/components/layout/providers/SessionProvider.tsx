"use client";

import { SessionProvider } from "next-auth/react";
import React, { ReactNode } from "react";

/**
 * Higher-order component to provide authentication context to the application.
 */
export const IdentitySessionProvider = ({ children }: { children: ReactNode }) => {
  return <SessionProvider>{children}</SessionProvider>;
};
