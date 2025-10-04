import "./globals.css"
import Link from "next/link"
import type { ReactNode } from "react"

export const metadata = {
  title: "Syed Anfal Haider Shah | Portfolio",
  description: "Personal portfolio website built with Next.js 15",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen font-sans">
        {/* Navbar */}
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Syed Anfal Haider Shah</h1>
          <nav className="space-x-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">My Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 p-4 text-center space-x-4">
          <a href="https://www.facebook.com/profile.php?id=61580228133481" target="_blank">Facebook</a>
          <a href="https://x.com/home" target="_blank">Twitter</a>
          <a href="https://linkedin.com" target="_blank">LinkedIn</a>
          <a href="https://github.com/dashboard" target="_blank">GitHub</a>
        </footer>
      </body>
    </html>
  )
}
