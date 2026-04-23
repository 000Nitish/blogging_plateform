import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { Post, User } from '@/types'

export const revalidate = 0

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: userData } = await supabase.from('users').select('*').eq('id', user.id).single()
  const currentUser = userData as User

  let queryBuilder = supabase.from('posts').select('*, author:users!posts_author_id_fkey(name)')
  
  // If author, show only their posts. If admin, show all posts. 
  // Viewers shouldn't really be here, but we can show them a message.
  if (currentUser.role === 'author') {
    queryBuilder = queryBuilder.eq('author_id', currentUser.id)
  }

  const { data: postsData } = await queryBuilder.order('created_at', { ascending: false })
  const posts = (postsData || []) as Post[]

  return (
    <div className="max-w-6xl mx-auto py-12">
      <div className="glass rounded-3xl p-8 mb-12 border border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent z-0" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Welcome, {currentUser.name}</h1>
            <p className="text-muted text-lg">
              You are logged in as an <span className="font-semibold text-primary capitalize">{currentUser.role}</span>.
            </p>
          </div>
          
          {['author', 'admin'].includes(currentUser.role) && (
            <Link 
              href="/posts/create"
              className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/25 whitespace-nowrap"
            >
              + Create New Post
            </Link>
          )}
        </div>
      </div>

      {currentUser.role === 'viewer' ? (
        <div className="text-center py-20 glass rounded-3xl border border-border/50">
          <div className="text-6xl mb-4">👀</div>
          <h2 className="text-2xl font-bold mb-2">Viewer Dashboard</h2>
          <p className="text-muted">As a viewer, you can read articles and leave comments.</p>
          <div className="mt-8">
            <Link href="/" className="text-primary hover:underline">Explore Articles →</Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight">
              {currentUser.role === 'admin' ? 'All Platform Posts' : 'Your Posts'}
            </h2>
            <span className="bg-secondary px-3 py-1 rounded-full text-sm font-medium text-muted">
              {posts.length} {posts.length === 1 ? 'post' : 'posts'}
            </span>
          </div>
          
          {posts.length === 0 ? (
            <div className="text-center py-20 glass rounded-3xl border border-border/50">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-2">No posts yet</h3>
              <p className="text-muted mb-6">Start writing your first article today.</p>
              <Link 
                href="/posts/create"
                className="bg-primary hover:bg-primary-hover text-white font-medium py-2 px-6 rounded-xl transition-all"
              >
                Create Post
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
