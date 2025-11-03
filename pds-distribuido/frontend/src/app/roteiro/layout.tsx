'use client'

import { RoteiroProvider } from "./context/RoteiroContext"

export default function RoteiroLayout({ children }: { children: React.ReactNode }) {

  return (
    <RoteiroProvider>
      <main className="flex flex-col items-center justify-center m-6 p-6 space-y-8">
        {children}
      </main>
    </RoteiroProvider>
  )
}