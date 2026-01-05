"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import ReactLenis from "lenis/react";
// import Header from "@/components/Header";
import Header from "../components/meta/Header";
import Footer from "../components/meta/Footer";


const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "Untrustnova - Try to making something fun and useful on our project.",
//   description: "An independent collective of developers, designers, and engineers building human-centered digital products. What started as a side project has grown into a creative technology studio focused on reliability, clarity, and the right amount of curiosity."
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-linear-to-b from-blue-50/30 via-white to-purple-50/30">
        <ReactLenis root>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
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
