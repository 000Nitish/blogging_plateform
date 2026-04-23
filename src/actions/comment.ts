'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addComment(postId: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const comment_text = formData.get('comment_text') as string
  if (!comment_text) return { error: 'Comment text is required' }

  const { error } = await supabase.from('comments').insert({
    post_id: postId,
    user_id: user.id,
    comment_text
  })

  if (error) return { error: error.message }

  revalidatePath(`/posts/${postId}`)
}

export async function deleteComment(commentId: string, postId: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.from('comments').delete().eq('id', commentId)

  if (error) return { error: error.message }

  revalidatePath(`/posts/${postId}`)
}
