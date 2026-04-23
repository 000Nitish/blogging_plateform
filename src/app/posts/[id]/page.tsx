import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatDistanceToNow } from 'date-fns'
import Link from 'next/link'
import CommentSection from '@/components/CommentSection'
import { Post, Comment, User } from '@/types'
import { Edit } from 'lucide-react'
import DeletePostButton from '@/components/DeletePostButton'

export const revalidate = 0;

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const postId = resolvedParams.id;
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  let currentUser: User | null = null
  
  if (user) {
    const { data } = await supabase.from('users').select('*').eq('id', user.id).single()
    currentUser = data
  }

  const { data: postData, error } = await supabase
    .from('posts')
    .select('*, author:users!posts_author_id_fkey(name)')
    .eq('id', postId)
    .single()

  if (error || !postData) {
    notFound()
  }

  const post = postData as Post

  const { data: commentsData } = await supabase
    .from('comments')
    .select('*, user:users!comments_user_id_fkey(name)')
    .eq('post_id', postId)
    .order('created_at', { ascending: true })

  const comments = (commentsData || []) as Comment[]

  const canEdit = currentUser && (currentUser.role === 'admin' || currentUser.id === post.author_id)

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="mb-8 flex justify-between items-start">
        <Link href="/" className="text-muted hover:text-foreground flex items-center gap-2 transition-colors">
          <span>←</span> Back to posts
        </Link>
        {canEdit && (
          <div className="flex gap-3">
            <Link 
              href={`/posts/${post.id}/edit`}
              className="flex items-center gap-2 bg-secondary/80 hover:bg-secondary text-foreground px-4 py-2 rounded-xl transition-colors border border-border/50"
            >
              <Edit size={16} />
              <span>Edit Post</span>
            </Link>
            <DeletePostButton postId={post.id} />
          </div>
        )}
      </div>

      <article className="glass rounded-3xl overflow-hidden border border-border/50 shadow-2xl">
        {post.image_url && (
          <div className="w-full h-[400px] overflow-hidden">
            <img 
              src={post.image_url} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-10 pb-10 border-b border-border/50">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {post.author?.name?.charAt(0) || '?'}
            </div>
            <div>
              <p className="font-medium text-lg text-foreground">{post.author?.name || 'Unknown Author'}</p>
              <p className="text-sm text-muted">
                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
              </p>
            </div>
          </div>

          {post.summary && (
            <div className="mb-10 p-6 rounded-2xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M12 3V20" /><path d="M5 12h14" />
                </svg>
              </div>
              <div className="flex items-center gap-2 mb-3 text-primary font-semibold text-sm uppercase tracking-wider">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                AI Generated Summary
              </div>
              <p className="text-foreground/80 italic leading-relaxed">
                "{post.summary}"
              </p>
            </div>
          )}

          <div className="prose prose-invert prose-lg max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed">
            {post.body}
          </div>
        </div>
      </article>

      <CommentSection postId={post.id} comments={comments} currentUser={currentUser} />
    </div>
  )
}
