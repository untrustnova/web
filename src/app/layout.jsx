"use client";

import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import ReactLenis from "lenis/react";
import Footer from "../components/meta/Footer";
import Header from "../components/meta/Header";
import { LanguageProvider } from "../lib/LanguageContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Prevent theme flash-of-white on load
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem('theme') || 'light';
                  if (savedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  
                  const savedLang = localStorage.getItem('lang') || (navigator.language.startsWith('id') ? 'id' : 'en');
                  document.documentElement.lang = savedLang;
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        <ReactLenis root>
          <LanguageProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ReactLenis>
      </body>
    </html>
  );
}
// import { Inter, Geist_Mono, Indie_Flower } from "next/font/google"
// import "./globals.css"
// import Root from "./root"
// import Header from "@/components/meta/Header"
// import Contactpage from "./contact"
// import MessageOfTheDay from "@/components/meta/Motd"
// import Footer from "@/components/meta/Footer"

// const interReg = Inter({
//   variable: "--font-inter-regular",
//   subsets: ["latin"],
//   preload: true
// })
// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
//   preload: true
// })
// const indieFlower = Indie_Flower({
//   variable: "--font-indie",
//   subsets: ["latin"],
//   weight: "400",
//   preload: true
// })

// export const metadata = {
//   title: "Untrustnova - Try to making something fun and useful on our project.",
//   description: "An independent collective of developers, designers, and engineers building human-centered digital products. What started as a side project has grown into a creative technology studio focused on reliability, clarity, and the right amount of curiosity.",
// }

// export default function RootLayout({ children }) {
//   return <html lang="en">
//     <body className={`${interReg.variable} ${geistMono.variable} ${indieFlower.variable} antialiased`}>
//       <Root>
//         {/* for testing only  */}
//         {/* <Contactpage />  */}
//         <MessageOfTheDay />
//         <Header />
//         <main className="w-full min-h-[calc(100dvh-200px)]">
//           {children}
//         </main>
//         <Footer />
//       </Root>
//     </body>
//   </html>
// }
