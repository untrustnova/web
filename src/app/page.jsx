import Homepage from "./Home"
import ReactLenis from "lenis/react"

const siteName = "Untrustnova"
const baseURL = "https://untrustnova.com" 
const title = "Untrustnova - Try to make something fun and useful in our project."
const description = "An independent collective of developers, designers, and engineers building human-centered digital products. What started as a side project has grown into a creative technology studio focused on reliability, clarity, and the right amount of curiosity."

export const metadata = {
  siteName: siteName,
  title: {
    default: title,
    template: `%s | ${siteName}`, 
  },
  referrer: "origin-when-cross-origin",
  description: description,
  keywords: [
    "creative technology", 
    "digital products", 
    "development studio", 
    "design collective",
    "human-centered design",
    "web development",
    "software studio",
    "digital agency"
  ],
  authors: [{ name: "Nouva-Chan" }], 
  publisher: "Untrustnova",
  creator: "Untrustnova",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: { 
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: { 
    canonical: '/',
  },
  metadataBase: new URL(baseURL),
  openGraph: {
    title: title,
    description: description,
    url: baseURL,
    siteName: siteName,
    images: [{
      url: "/image.webp",
      width: 1200, 
      height: 630,
      alt: "Untrustnova - Creative Technology Studio",
    }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
    images: ["/image.webp"], 
    creator: "@untrustnova", 
    site: "@untrustnova",
  },
  verification: {
    google: "verification-code", 
  },
  category: "technology", 
  // other: {
  //   "apple-mobile-web-app-capable": "yes",
  //   "mobile-web-app-capable": "yes",
  //   "theme-color": "#000000", 
  //   "viewport": "width=device-width, initial-scale=1, maximum-scale=5", // Better viewport control
  // }
}

export default function Home() {
  return (
    <>
      <ReactLenis root />
      <Homepage />
    </>
  )
}