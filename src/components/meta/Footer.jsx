"use client";

import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconBrandThreads, IconExternalLink } from "@tabler/icons-react";
import { InstagramIcon } from "lucide-react";
import Image from "next/image"
import Link from "next/link";

const listSocialMedia = [
  { icon: <IconBrandInstagram size={18}/>, label: "Instagram", href: "" },
  { icon: <IconBrandThreads size={18}/>, label: "Threads", href: "" },
  { icon: <IconBrandLinkedin size={18}/>, label: "LinkedIn", href: "" },
  { icon: <IconBrandGithub size={18}/>, label: "Github", href: "" },
]
const companyLists = [
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/service", label: "Service" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]
const resourceLists = [
  { href: "https://github.com/untrustnova/openlibms", label: "Open LibMS" },
  { href: "https://github.com/untrustnova/noticms", label: "NotiCMS" },
  { href: "https://github.com/untrustnova/untrustwire", label: "Untrustwire TCP" },
  { href: "https://github.com/untrustnova/bluego", label: "BlueGo" },
]

export default function Footer() {
  return <div className="xl:p-6">
    <footer className="w-full bg-black text-white p-4 py-8 md:h-[490px] md:flex items-center xl:rounded-2xl">
      <div className="w-full max-w-5xl m-auto flex flex-wrap">
        <div className="w-full sm:w-[290px] px-1.5">
          <div className="w-full flex items-center">
            <Image
              width={40}
              height={40}
              quality={90}
              alt="Icon"
              src="/icon-reverse.png"
              loading="eager"
              className="h-9"
            />
            <span className="ml-1.5 font-semibold">Untrustnova</span>
          </div>
          <ul className="text-sm font-medium mt-3.5">
            {listSocialMedia.map((items, key) => (
              <li className="w-full flex items-center py-1.5" key={key}>
                <div className="w-[30px]">{items.icon}</div>
                <a href={items.href}>{items.label}</a>
              </li>
            ))}
          </ul>
          <small className="w-full block mt-8 font-geist text-neutral-400">{`© ${new Date().getFullYear()} Untrustnova, All rights reserved.`}</small>
        </div>
        <div className="w-full sm:w-[calc(100%-290px)] px-1.5 mt-5 sm:pt-2 flex flex-wrap">
          <div className="w-full sm:w-[calc(100%/2)] max-sm:mt-3.5 sm:pl-1.5">
            <h4 className="text-base font-geist font-semibold text-neutral-500">Company</h4>
            <ul className="w-full mt-3.5 flex flex-wrap">
              {companyLists.map((items, key) => (
                <li key={key} className="text-sm py-1.5 pr-2.5">
                  <Link href={items.href}>{items.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full sm:w-[calc(100%/2)] max-sm:mt-3.5 sm:pl-1.5">
            <h4 className="text-base font-geist font-semibold text-neutral-500">Resources</h4>
            <ul className="w-full mt-3.5 flex flex-wrap">
              {resourceLists.map((items, key) => (
                <li key={key} className="text-sm py-1.5 pr-2.5">
                  <a href={items.href} target="_blank" className="flex items-center" rel="noopener">
                    <IconExternalLink size={17}/>
                    <span className="ml-1.5">{items.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  </div>
}