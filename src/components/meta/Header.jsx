"use client";

import { GithubIcon } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { IconMenu2 } from "@tabler/icons-react";

const linkList = [
  { href: "/service", label: "Service" },
  { href: "/team", label: "Team" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/contact", label: "Contact" },
]

function LinkNavigation({ data }) {
  if(!data.label || !data.href) {
    return <></>
  }
  return <Link className="px-2.5 mx-1 py-1.5 text-sm font-medium flex items-center hover:bg-neutral-100 duration-200 rounded-md max-lg:text-lg max-lg:text-center max-lg:justify-center max-lg:py-2 max-lg:px-5" href={data.href}>
    {data.isNew && <span className="text-[0.6rem] px-1.5 py-0.5 text-white bg-red-500 rounded-md mr-1.5">New!</span>}
    <span>{data.label}</span>
  </Link>
}

export default function Header() {
  const [isOpen, setOpen] = useState(false)

  return <header className="w-full h-20 sticky top-0 left-0 right-0 bg-white px-4 z-100">
    <div className="w-full h-20 max-w-5xl m-auto flex items-center justify-between text-black">
      <div className="w-[139px]">
        <Link href="/" className="flex items-center">
          <Image
            width={40}
            height={40}
            quality={90}
            alt="Icon"
            src="/icon.png"
            loading="eager"
            className="h-9"
          />
          <span className="ml-1.5 font-semibold">Untrustnova</span>
        </Link>
      </div>
      <nav className={"w-auto flex items-center justify-center max-lg:absolute max-lg:w-full max-lg:top-20 max-lg:left-0 max-lg:flex-col bg-white duration-400 overflow-hidden "+(!isOpen? "max-lg:h-0":"max-lg:h-[calc(100dvh-80px)]")}>
        {linkList.map((items, key) => (
          <LinkNavigation key={key} data={items}/>
        ))}
      </nav>
      <div className="w-[139px] flex justify-end">
        <button onClick={() => { setOpen(!isOpen) }} className="border border-neutral-300 p-2 rounded-md cursor-pointer lg:hidden">
          <IconMenu2 size={19}/>
        </button>
        <a href="https://github.com/untrustnova" target="blank" rel="noopener" className="px-3.5 py-1.5 bg-black text-white rounded-md text-sm flex items-center cursor-pointer select-none shadow-[inset_0px_2px_0px_rgba(255,255,255,0.25)] max-lg:hidden">
          <GithubIcon size={18}/>
          <span className="ml-2 font-semibold">GitHub</span>
        </a>
      </div>
    </div>
  </header>
}