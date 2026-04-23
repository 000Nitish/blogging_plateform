import { createClient } from '@/lib/supabase/server'
import PostCard from '@/components/PostCard'
import Search from '@/components/Search'
import Pagination from '@/components/Pagination'
import { Post } from '@/types'
import { Suspense } from 'react'

export const revalidate = 0; // Disable static caching for dynamic content

async function Posts({ query, currentPage }: { query: string; currentPage: number }) {
  const supabase = await createClient()
  const itemsPerPage = 6
  
  let queryBuilder = supabase
    .from('posts')
    .select('*, author:users!posts_author_id_fkey(name)', { count: 'exact' })
    .order('created_at', { ascending: false })
    
  if (query) {
    queryBuilder = queryBuilder.ilike('title', `%${query}%`)
  }

  const from = (currentPage - 1) * itemsPerPage
  const to = from + itemsPerPage - 1

  const { data, count, error } = await queryBuilder.range(from, to)

  if (error) {
    console.error(error)
    return <div className="text-red-400 p-4 bg-red-500/10 rounded-xl">Error loading posts.</div>
  }

  const posts = data as Post[]
  const totalPages = count ? Math.ceil(count / itemsPerPage) : 0

  if (!posts || posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-4">📭</div>
        <h3 className="text-xl font-bold text-foreground">No posts found</h3>
        <p className="text-muted mt-2">Try adjusting your search or check back later.</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <Pagination totalPages={totalPages} />
    </>
  )
}

function PostsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="glass rounded-2xl h-[400px] animate-pulse flex flex-col">
          <div className="h-48 bg-secondary/50 w-full" />
          <div className="p-6 space-y-4 flex-1">
            <div className="h-6 bg-secondary/50 rounded-md w-3/4" />
            <div className="space-y-2">
              <div className="h-4 bg-secondary/50 rounded-md w-full" />
              <div className="h-4 bg-secondary/50 rounded-md w-5/6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<{ query?: string; page?: string }>
}) {
  const params = await searchParams
  const query = params?.query || ''
  const currentPage = Number(params?.page) || 1

  return (
    <div className="space-y-12">
      <section className="text-center py-16 px-4 relative overflow-hidden rounded-3xl glass mt-8">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-900/10 z-0" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Explore the Future of <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">AI Summarized</span> Blogging
          </h1>
          <p className="text-lg md:text-xl text-muted">
            Discover articles with instantly generated intelligent summaries. Saving you time while delivering premium content.
          </p>
          <div className="pt-4 flex justify-center">
            <Search />
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Latest Articles</h2>
        </div>
        
        <Suspense key={query + currentPage} fallback={<PostsSkeleton />}>
          <Posts query={query} currentPage={currentPage} />
        </Suspense>
      </section>
    </div>
  )
}
