'use client'

import { useState } from 'react'
import { addComment, deleteComment } from '@/actions/comment'
import { formatDistanceToNow } from 'date-fns'
import { Comment, User } from '@/types'
import { Trash2 } from 'lucide-react'
import { useToast } from './ToastProvider'

export default function CommentSection({ 
  postId, 
  comments,
  currentUser 
}: { 
  postId: string, 
  comments: Comment[],
  currentUser: User | null
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await addComment(postId, formData)
      if (result?.error) {
        setError(result.error)
        toast(result.error, 'error')
      } else {
        (e.target as HTMLFormElement).reset()
        toast('Comment added!', 'success')
      }
    } catch (err) {
      setError('An unexpected error occurred')
      toast('An unexpected error occurred', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    if (confirm('Delete this comment?')) {
      try {
        const result = await deleteComment(commentId, postId)
        if (result?.error) {
          toast(result.error, 'error')
        } else {
          toast('Comment deleted', 'success')
        }
      } catch (err) {
        toast('Failed to delete comment', 'error')
      }
    }
  }

  const canDelete = (commentUserId: string) => {
    if (!currentUser) return false;
    return currentUser.role === 'admin' || currentUser.id === commentUserId;
  }

  return (
    <div className="mt-12 pt-12 border-t border-border/50">
      <h3 className="text-2xl font-bold tracking-tight mb-8">Comments ({comments.length})</h3>

      {currentUser ? (
        <form onSubmit={handleSubmit} className="mb-10 glass p-6 rounded-2xl border border-border/50 shadow-sm">
          {error && (
            <div className="bg-red-500/10 text-red-400 p-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}
          <textarea 
            name="comment_text" 
            required 
            rows={3}
            className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y mb-4"
            placeholder="Add a comment..."
          />
          <div className="flex justify-end">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-primary hover:bg-primary-hover text-white font-medium py-2 px-6 rounded-xl transition-all shadow-sm disabled:opacity-50"
            >
              {loading ? 'Posting...' : 'Post Comment'}
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-10 p-6 glass rounded-2xl border border-border/50 text-center">
          <p className="text-muted mb-2">Please sign in to join the discussion.</p>
        </div>
      )}

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="p-6 rounded-2xl bg-secondary/20 border border-border/30">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  {comment.user?.name?.charAt(0) || '?'}
                </div>
                <div>
                  <span className="font-medium text-foreground">{comment.user?.name || 'Unknown User'}</span>
                  <span className="text-xs text-muted ml-3">
                    {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                  </span>
                </div>
              </div>
              
              {canDelete(comment.user_id) && (
                <button 
                  onClick={() => handleDeleteComment(comment.id)}
                  className="text-muted hover:text-red-400 p-2 transition-colors"
                  title="Delete comment"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
            <p className="text-foreground/90 mt-3 whitespace-pre-wrap pl-11">
              {comment.comment_text}
            </p>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="text-muted text-center py-8">No comments yet. Be the first to share your thoughts!</p>
        )}
      </div>
    </div>
  )
}
