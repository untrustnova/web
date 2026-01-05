"use client";

import { GithubIcon, MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home", exact: true },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative w-10 h-10">
                <Image
                  src="https://raw.githubusercontent.com/untrustnova/.github/main/icon.webp"
                  alt="Untrustnova"
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
              </div>
              <span className="text-xl font-bold bg-linear-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Untrustnova
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = link.exact ? pathname === link.href : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-linear-to-r from-blue-600 to-black text-white"
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/untrustnova"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center px-4 py-2 bg-gray-900 text-white rounded-full hover:bg-black transition-colors"
            >
              <GithubIcon className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">GitHub</span>
            </a>
            
            {/* <Link
              href="/contact"
              // className="hidden md:flex items-center px-6 py-2 bg-linear-to-r from-blue-600 to-black text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
               className="hidden md:flex items-center px-6 py-2 bg-black text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
            >
              Get Started
            </Link> */}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = link.exact ? pathname === link.href : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-lg text-base font-medium ${
                      isActive
                        ? "bg-linear-to-r from-blue-600 to-black text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-gray-100">
                <a
                  href="https://github.com/untrustnova"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-black transition-colors mb-2"
                >
                  <GithubIcon className="w-5 h-5 mr-2" />
                  <span className="font-medium">GitHub</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center px-4 py-3 bg-linear-to-r from-blue-600 to-black text-white rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// LEGACY CODE 
///
///
///


// "use client";

// import { GithubIcon } from "lucide-react"
// import Link from "next/link"
// import Image from "next/image"
// import { useState } from "react"
// import { IconMenu2 } from "@tabler/icons-react";

// const linkList = [
//   { href: "/service", label: "Service" },
//   { href: "/team", label: "Team" },
//   { href: "/roadmap", label: "Roadmap" },
//   { href: "/contact", label: "Contact" },
// ]

// function LinkNavigation({ data }) {
//   if(!data.label || !data.href) {
//     return <></>
//   }
//   return <Link className="px-2.5 mx-1 py-1.5 text-sm font-medium flex items-center hover:bg-neutral-100 duration-200 rounded-md max-lg:text-lg max-lg:text-center max-lg:justify-center max-lg:py-2 max-lg:px-5" href={data.href}>
//     {data.isNew && <span className="text-[0.6rem] px-1.5 py-0.5 text-white bg-red-500 rounded-md mr-1.5">New!</span>}
//     <span>{data.label}</span>
//   </Link>
// }

// export default function Header() {
//   const [isOpen, setOpen] = useState(false)

//   return <header className="w-full h-20 sticky top-0 left-0 right-0 bg-white px-4 z-100">
//     <div className="w-full h-20 max-w-5xl m-auto flex items-center justify-between text-black">
//       <div className="w-[139px]">
//         <Link href="/" className="flex items-center">
//           <Image
//             width={40}
//             height={40}
//             quality={90}
//             alt="Icon"
//             src="/icon.png"
//             loading="eager"
//             className="h-9"
//           />
//           <span className="ml-1.5 font-semibold">Untrustnova</span>
//         </Link>
//       </div>
//       <nav className={"w-auto flex items-center justify-center max-lg:absolute max-lg:w-full max-lg:top-20 max-lg:left-0 max-lg:flex-col bg-white duration-400 overflow-hidden "+(!isOpen? "max-lg:h-0":"max-lg:h-[calc(100dvh-80px)]")}>
//         {linkList.map((items, key) => (
//           <LinkNavigation key={key} data={items}/>
//         ))}
//       </nav>
//       <div className="w-[139px] flex justify-end">
//         <button onClick={() => { setOpen(!isOpen) }} className="border border-neutral-300 p-2 rounded-md cursor-pointer lg:hidden">
//           <IconMenu2 size={19}/>
//         </button>
//         <a href="https://github.com/untrustnova" target="blank" rel="noopener" className="px-3.5 py-1.5 bg-black text-white rounded-md text-sm flex items-center cursor-pointer select-none shadow-[inset_0px_2px_0px_rgba(255,255,255,0.25)] max-lg:hidden">
//           <GithubIcon size={18}/>
//           <span className="ml-2 font-semibold">GitHub</span>
//         </a>
//       </div>
//     </div>
//   </header>
// }