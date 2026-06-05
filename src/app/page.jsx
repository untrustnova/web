import ReactLenis from "lenis/react";
import Homepage from "./Home";

const siteName = "Novarsity";
const baseURL = "https://novarsity.com";
const title = "Novarsity - Premium Digital Technology & Creative Studio";
const description =
  "Novarsity is a creative technology studio building premium websites, mobile applications, secure network infrastructure, graphic branding, and 3D animations.";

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
    "web development",
    "app development",
    "networking infrastructure",
    "3d animation",
    "graphic design",
  ],
  authors: [{ name: "Novarsity Team" }],
  publisher: "Novarsity",
  creator: "Novarsity",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  metadataBase: new URL(baseURL),
  openGraph: {
    title: title,
    description: description,
    url: baseURL,
    siteName: siteName,
    images: [
      {
        url: "/image.webp",
        width: 1200,
        height: 630,
        alt: "Novarsity - Digital Technology Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
    images: ["/image.webp"],
    creator: "@novarsity",
    site: "@novarsity",
  },
  verification: {
    google: "verification-code",
  },
  category: "technology",
};

export default function Home() {
  return (
    <>
      <ReactLenis root />
      <Homepage />
    </>
  );
}
