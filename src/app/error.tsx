'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-6xl mb-6">⚠️</div>
      <h2 className="text-3xl font-bold mb-4 tracking-tight">Something went wrong!</h2>
      <p className="text-muted mb-8 max-w-md">
        We encountered an unexpected error. This has been logged and we're looking into it.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-primary/25"
        >
          Try again
        </button>
        <Link
          href="/"
          className="bg-secondary hover:bg-secondary/80 text-foreground px-6 py-2.5 rounded-xl font-medium transition-all border border-border/50"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
