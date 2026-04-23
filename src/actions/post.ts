'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { generateSummary } from '@/lib/ai'

export async function createPost(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const title = formData.get('title') as string
  const body = formData.get('body') as string
  const image_url = formData.get('image_url') as string

  if (!title || !body) return { error: 'Title and body are required' }

  // Generate AI Summary
  const summary = await generateSummary(title, body)

  const { error } = await supabase.from('posts').insert({
    title,
    body,
    image_url,
    summary,
    author_id: user.id
  })

  if (error) return { error: error.message }

  revalidatePath('/')
  redirect('/')
}

export async function updatePost(postId: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  // Check if user is author or admin
  const { data: post } = await supabase.from('posts').select('author_id').eq('id', postId).single()
  const { data: profile } = await supabase.from('users').select('role').eq('id', user.id).single()
  
  if (!post || (post.author_id !== user.id && profile?.role !== 'admin')) {
    return { error: 'You do not have permission to edit this post' }
  }

  const title = formData.get('title') as string
  const body = formData.get('body') as string
  const image_url = formData.get('image_url') as string
  const summary = formData.get('summary') as string

  if (!title || !body) return { error: 'Title and body are required' }

  // We do NOT regenerate the summary on edit according to requirements, 
  // but we allow manual editing of the existing summary.
  const { error } = await supabase.from('posts')
    .update({ 
      title, 
      body, 
      image_url, 
      summary,
      updated_at: new Date().toISOString() 
    })
    .eq('id', postId)

  if (error) return { error: error.message }

  revalidatePath(`/posts/${postId}`)
  revalidatePath('/')
  redirect(`/posts/${postId}`)
}

export async function deletePost(postId: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.from('posts').delete().eq('id', postId)

  if (error) return { error: error.message }

  revalidatePath('/')
  redirect('/')
}

export async function regeneratePostSummary(postId: string) {
  const supabase = await createClient()
  
  const { data: post, error: fetchError } = await supabase
    .from('posts')
    .select('title, body')
    .eq('id', postId)
    .single()

  if (fetchError || !post) return { error: 'Post not found' }

  const summary = await generateSummary(post.title, post.body)

  const { error: updateError } = await supabase
    .from('posts')
    .update({ summary })
    .eq('id', postId)

  if (updateError) return { error: updateError.message }

  revalidatePath(`/posts/${postId}`)
  return { success: true, summary }
}
