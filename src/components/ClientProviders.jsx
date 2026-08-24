"use client";

import ReactLenis from "lenis/react";
import { IntroProvider } from "../lib/IntroContext";
import { LanguageProvider } from "../lib/LanguageContext";

export default function ClientProviders({ children }) {
  return (
    <ReactLenis root>
      <LanguageProvider>
        <IntroProvider>{children}</IntroProvider>
      </LanguageProvider>
    </ReactLenis>
  );
}
