import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { Post } from '@/types'
import EditPostForm from './EditPostForm'

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const postId = resolvedParams.id;
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: userData } = await supabase.from('users').select('*').eq('id', user.id).single()

  const { data: postData, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', postId)
    .single()

  if (error || !postData) {
    notFound()
  }

  const post = postData as Post
  const canEdit = userData && (userData.role === 'admin' || userData.id === post.author_id)

  if (!canEdit) {
    redirect('/')
  }

  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Edit Post</h1>
        <p className="text-muted">Update your post content.</p>
      </div>

      <EditPostForm post={post} />
    </div>
  )
}
