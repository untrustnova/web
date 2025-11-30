"use client";

import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";
import { ArrowRightIcon, CameraIcon, CloudyIcon, DatabaseIcon, Globe2Icon } from "lucide-react"
import Image from "next/image"

export default function Homepage() {
  return <>
    {/* Hero Section */}
    <div className="w-full max-w-4xl m-auto h-[calc(100dvh-140px)] flex flex-col items-center justify-center px-4">
      <div className="w-[180px] h-[180px]">
        <Image
          width={180}
          height={180}
          alt="Icon"
          src="https://raw.githubusercontent.com/untrustnova/.github/main/icon.webp"
        />
      </div>
      <h2 className="text-4xl font-bold text-center mb-4.5">Untrustnova</h2>
      <p className="text-base text-center mb-4.5 text-neutral-700">We work where <span className="font-semibold font-indie text-blue-500">design</span> × <span className="font-semibold font-indie text-fuchsia-500">engineering</span> × <span className="font-semibold font-indie text-emerald-500">curiosity</span> meet-turning small ideas into tools that empower people and communities. We don’t chase trends or perfection. We chase learning-the kind you get when you break something, fix it, and accidentally make it better.</p>
      <button className="bg-black text-white px-4 py-2 rounded-xl cursor-pointer flex items-center shadow-md">
        <span className="font-semibold mr-1.5">Join our community!</span>
        <ArrowRightIcon strokeWidth={1.8} size={18}/>
      </button>
    </div>
    {/* What is in our community? */}
    <div className="w-full max-w-5xl m-auto flex flex-col items-center justify-center px-4 py-40">
      <h2 className="text-4xl font-bold text-center mb-4.5">What is in our community?</h2>
      <p className="text-base text-center mb-4.5 text-neutral-700">We try to making something fun and useful on our project.</p>
      <div className="w-full flex flex-wrap items-start mt-10">
        <div className="w-full sm:w-[calc(100%/2)] xl:w-[calc(100%/4)] mb-6 px-1.5 flex flex-col justify-center items-center">
          <div className="w-12 h-12 p-3 flex bg-neutral-100 text-neutral-800 border border-neutral-300 rounded-xl">
            <CloudyIcon />
          </div>
          <b className="my-3.5 mb-2 text-center">Digital Service</b>
          <p className="text-sm text-neutral-600 text-center max-w-3xs">Digital-based services that simplify your daily activities or support creative projects.</p>
        </div>
        <div className="w-full sm:w-[calc(100%/2)] xl:w-[calc(100%/4)] mb-6 px-1.5 flex flex-col justify-center items-center">
          <div className="w-12 h-12 p-3 flex bg-neutral-100 text-neutral-800 border border-neutral-300 rounded-xl">
            <DatabaseIcon />
          </div>
          <b className="my-3.5 mb-2 text-center">API Service</b>
          <p className="text-sm text-neutral-600 text-center max-w-3xs">Providing an application programming interface for seamless data.</p>
        </div>
        <div className="w-full sm:w-[calc(100%/2)] xl:w-[calc(100%/4)] mb-6 px-1.5 flex flex-col justify-center items-center">
          <div className="w-12 h-12 p-3 flex bg-neutral-100 text-neutral-800 border border-neutral-300 rounded-xl">
            <CameraIcon />
          </div>
          <b className="my-3.5 mb-2 text-center">Content Creator</b>
          <p className="text-sm text-neutral-600 text-center max-w-3xs">A platform for creators to produce engaging, educational, and entertaining content for the community.</p>
        </div>
        <div className="w-full sm:w-[calc(100%/2)] xl:w-[calc(100%/4)] mb-6 px-1.5 flex flex-col justify-center items-center">
          <div className="w-12 h-12 p-3 flex bg-neutral-100 text-neutral-800 border border-neutral-300 rounded-xl">
            <Globe2Icon />
          </div>
          <b className="my-3.5 mb-2 text-center">Website</b>
          <p className="text-sm text-neutral-600 text-center max-w-3xs">Providing comprehensive solutions for designing and building functional websites.</p>
        </div>
      </div>
    </div>
    {/* Meet our team */}
    {/* Buat lebih kaya cards, nanti ada shortcut buat ke github, instagram/facebook sama linkedin */}
    <div className="xl:p-6 xl:py-12">
      <div className="w-full bg-neutral-100 border border-neutral-200 image-dot xl:rounded-xl">
        <div className="w-full max-w-5xl m-auto flex flex-col items-center justify-center px-4 py-40">
          <h2 className="text-4xl font-bold text-center mb-4.5">Meet our team</h2>
          <p className="text-base text-center mb-4.5 text-neutral-700">Reviews from several people about our work.</p>
          <div className="w-full flex flex-wrap items-start mt-10 gap-x-2">
            <div className="w-full md:w-[calc(100%/3-10px)] px-1.5 p-3 flex flex-col justify-center items-center">
              <div className="w-full max-w-28">
                <div className="relative overflow-hidden w-full pt-[100%] rounded-md">
                  <Image
                    className="absolute top-0 left-0 right-0 bottom-0 w-full h-full"
                    width={140}
                    height={140}
                    alt="Image"
                    src="https://github.com/witthayanuraks.png"
                  />
                </div>
              </div>
              <b className="text-xl mt-4 text-center">Aris Noer Cahya</b>
              <p className="mt-2.5 text-sm text-center text-neutral-600 max-w-3xs">Head of Untrustnova (PM + HR), Frontend Dev, DevOps.</p>
              <div className="w-auto flex mt-3.5 text-neutral-600 items-center">
                <a href="#link" target="_blank" rel="noopener" className="px-1"><IconBrandInstagram /></a>
                <a href="#link" target="_blank" rel="noopener" className="px-1"><IconBrandLinkedin /></a>
                <a href="https://github.com/Witthayanuraks" target="_blank" rel="noopener" className="px-1"><IconBrandGithub /></a>
              </div>
            </div>
            <div className="w-full md:w-[calc(100%/3-10px)] px-1.5 p-3 flex flex-col justify-center items-center">
              <div className="w-full max-w-28">
                <div className="relative overflow-hidden w-full pt-[100%] rounded-md">
                  <Image
                    className="absolute top-0 left-0 right-0 bottom-0 w-full h-full"
                    width={140}
                    height={140}
                    alt="Image"
                    src="https://github.com/andrazero121.png"
                  />
                </div>
              </div>
              <b className="text-xl mt-4 text-center">Diandra Anursa</b>
              <p className="mt-2.5 text-sm text-center text-neutral-600 max-w-3xs">Backend Dev (PHP + JavaScript + Golang), DevOps.</p>
              <div className="w-auto flex mt-3.5 text-neutral-600 items-center">
                <a href="#link" target="_blank" rel="noopener" className="px-1"><IconBrandInstagram /></a>
                <a href="#link" target="_blank" rel="noopener" className="px-1"><IconBrandLinkedin /></a>
                <a href="https://github.com/AndraZero121" target="_blank" rel="noopener" className="px-1"><IconBrandGithub /></a>
              </div>
            </div>
            <div className="w-full md:w-[calc(100%/3-10px)] px-1.5 p-3 flex flex-col justify-center items-center">
              <div className="w-full max-w-28">
                <div className="relative overflow-hidden w-full pt-[100%] rounded-md">
                  <Image
                    className="absolute top-0 left-0 right-0 bottom-0 w-full h-full"
                    width={140}
                    height={140}
                    alt="Image"
                    src="https://github.com/ernestoyoofi.png"
                  />
                </div>
              </div>
              <b className="text-xl mt-4 text-center">Ernesto Yoofi</b>
              <p className="mt-2.5 text-sm text-center text-neutral-600 max-w-3xs">Fullstack Dev (JavaScript + Golang), Networking, SysAdmin.</p>
              <div className="w-auto flex mt-3.5 text-neutral-600 items-center">
                <a href="#link" target="_blank" rel="noopener" className="px-1"><IconBrandInstagram /></a>
                <a href="#link" target="_blank" rel="noopener" className="px-1"><IconBrandLinkedin /></a>
                <a href="https://github.com/ernestoyoofi" target="_blank" rel="noopener" className="px-1"><IconBrandGithub /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Any question? */}
    <div className="w-full max-w-5xl m-auto flex flex-col items-center justify-center px-4 py-40">
      <h2 className="text-4xl font-bold text-center mb-4.5">Any question about we?</h2>
      <p className="text-base text-center mb-4.5 text-neutral-700">Please contact us if you have any further questions or if there is anything else you need to ask.</p>
      <div className="px-3 py-1 rounded-xl bg-neutral-100 border border-neutral-200 font-geist text-sm cursor-pointer" onClick={() => {
        window.open(`mailto:${atob("dW50cnVzdG5vdmEyNUBnbWFpbC5jb20=")}`,"_blank")
      }}>
        <span>{`Contact to ${atob("dW50cnVzdG5vdmEyNUBnbWFpbC5jb20=")}`}</span>
      </div>
    </div>
  </>
}