import Image from "next/image"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="relative flex place-items-center">
        <Image src="/Logo2.jpg" alt="Pixora Logo" width={180} height={37} priority />
      </div>
      <h1 className="mt-8 text-4xl font-bold">Welcome to Pixora</h1>
    </main>
  )
}

