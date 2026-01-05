import Link from "next/link";

export default function NotFound() {
  return <div className="w-full h-[calc(100dvh-160px)] min-h-96 flex flex-col items-center justify-center p-4 py-3.5 (myFont.variable) font-sans text-center relative">
    <h2 className="text-3xl font-bold">Page Not Found!</h2>
    <p className="mt-3.5 max-w-lg text-center w-full">This page cannot be found, it may have been deleted or it no longer exists, try checking the url you visited again.</p>
    <div className="max-w-sm text-center">
      <div className="absolute pointer-events-none mt-[37px] -ml-[29px]">
        <img
          className="w-[150px] h-[150px]"
          src="/shiroko-up-lift.png"
          alt="Shiroko Lift Up"
        />
      </div>
      <Link className="bg-sky-600 text-white p-2 px-5.5 mt-4.5 inline-block z-10 rounded-md shadow-md" href="/">
        <p className="font-semibold px-3 text-white">Back To Home</p>
      </Link>
    </div>
  </div>
}