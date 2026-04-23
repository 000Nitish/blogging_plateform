'use client'

import { useState } from 'react'
import { updatePost, deletePost, regeneratePostSummary } from '@/actions/post'
import { Post } from '@/types'
import { Trash2, Sparkles, RefreshCw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/components/ToastProvider'

export default function EditPostForm({ post }: { post: Post }) {
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [regenLoading, setRegenLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  const [currentSummary, setCurrentSummary] = useState(post.summary || '')
  
  async function handleRegenerate() {
    setRegenLoading(true)
    toast('Regenerating AI summary...', 'info')
    try {
      const result = await regeneratePostSummary(post.id)
      if (result.success && result.summary) {
        setCurrentSummary(result.summary)
        toast('Summary regenerated successfully!', 'success')
      } else if (result.error) {
        toast(result.error, 'error')
      }
    } catch (err) {
      toast('Failed to regenerate summary', 'error')
    } finally {
      setRegenLoading(false)
    }
  }
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await updatePost(post.id, formData)
      if (result?.error) {
        setError(result.error)
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      setDeleteLoading(true)
      try {
        const result = await deletePost(post.id)
        if (result?.error) {
          setError(result.error)
          setDeleteLoading(false)
        }
      } catch (err) {
        setError('An unexpected error occurred')
        setDeleteLoading(false)
      }
    }
  }

  return (
    <div className="glass rounded-2xl p-8 border border-border/50 shadow-xl relative overflow-hidden">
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
            defaultValue={post.title}
            required 
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg font-medium"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground/80">Cover Image URL (Optional)</label>
          <input 
            type="url" 
            name="image_url" 
            defaultValue={post.image_url || ''}
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted/50"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-foreground/80">
              <span className="flex items-center gap-2">
                <Sparkles size={16} className="text-primary" />
                AI Summary
              </span>
            </label>
            <button 
              type="button"
              onClick={handleRegenerate}
              disabled={regenLoading}
              className="text-xs font-medium text-primary hover:text-primary-hover flex items-center gap-1 transition-colors bg-primary/10 px-2 py-1 rounded-md"
            >
              <RefreshCw size={12} className={regenLoading ? 'animate-spin' : ''} />
              {regenLoading ? 'Regenerating...' : 'Regenerate with AI'}
            </button>
          </div>
          <textarea 
            name="summary" 
            value={currentSummary}
            onChange={(e) => setCurrentSummary(e.target.value)}
            rows={4}
            className="w-full bg-secondary/30 border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y italic text-foreground/80"
            placeholder="AI summary will appear here..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground/80">Content</label>
          <textarea 
            name="body" 
            defaultValue={post.body}
            required 
            rows={12}
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y"
          />
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-border/50">
          <button 
            type="button"
            onClick={handleDelete}
            disabled={deleteLoading || loading}
            className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-3 rounded-xl transition-colors flex items-center gap-2"
          >
            <Trash2 size={20} />
            <span className="font-medium">{deleteLoading ? 'Deleting...' : 'Delete Post'}</span>
          </button>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="bg-secondary hover:bg-secondary/80 text-foreground font-medium py-3 px-6 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading || deleteLoading}
              className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
