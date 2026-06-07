"use client";

import ReactLenis from "lenis/react";
import { LanguageProvider } from "../lib/LanguageContext";

export default function ClientProviders({ children }) {
  return (
    <ReactLenis root>
      <LanguageProvider>{children}</LanguageProvider>
    </ReactLenis>
  );
}
