'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { replace } = useRouter()
  const currentPage = Number(searchParams.get('page')) || 1

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', pageNumber.toString())
    return `${pathname}?${params.toString()}`
  }

  const handlePageChange = (page: number) => {
    replace(createPageURL(page))
  }

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 mt-12 mb-8">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="p-2 rounded-xl border border-border/50 glass disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary/50 transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
      
      <span className="text-sm font-medium text-muted">
        Page <span className="text-foreground">{currentPage}</span> of {totalPages}
      </span>
      
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="p-2 rounded-xl border border-border/50 glass disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary/50 transition-colors"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  )
}
