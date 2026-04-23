'use client'

import { useState } from 'react'
import { createPost } from '@/actions/post'
import { useRouter } from 'next/navigation'
import { useToast } from '@/components/ToastProvider'

export default function CreatePostPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    
    try {
      toast('Generating AI summary and publishing...', 'info')
      const result = await createPost(formData)
      if (result?.error) {
        setError(result.error)
        toast(result.error, 'error')
      } else {
        toast('Post published with AI summary!', 'success')
      }
    } catch (err) {
      setError('An unexpected error occurred')
      toast('An unexpected error occurred', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Create New Post</h1>
        <p className="text-muted">Share your thoughts with the world. Our AI will automatically generate a summary.</p>
      </div>

      <div className="glass rounded-2xl p-8 border border-border/50 shadow-xl">
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl text-sm mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground/80">Title</label>
            <input 
              type="text" 
              name="title" 
              required 
              className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg font-medium"
              placeholder="Give your post a catchy title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-foreground/80">Cover Image URL (Optional)</label>
            <input 
              type="url" 
              name="image_url" 
              className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-foreground/80">Content</label>
            <textarea 
              name="body" 
              required 
              rows={12}
              className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y"
              placeholder="Write your amazing content here..."
            />
          </div>

          <div className="flex justify-end pt-4 border-t border-border/50">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  Publishing...
                </>
              ) : (
                'Publish Post'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
