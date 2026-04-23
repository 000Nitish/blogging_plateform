'use client'

import { useState } from 'react'
import { deletePost } from '@/actions/post'
import { Trash2 } from 'lucide-react'
import { useToast } from './ToastProvider'

export default function DeletePostButton({ postId }: { postId: string }) {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleDelete() {
    if (confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      setLoading(true)
      try {
        const result = await deletePost(postId)
        if (result?.error) {
          toast(result.error, 'error')
          setLoading(false)
        } else {
          toast('Post deleted successfully', 'success')
        }
      } catch (err) {
        console.error(err)
        toast('Failed to delete post', 'error')
        setLoading(false)
      }
    }
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-xl transition-colors border border-red-500/20"
    >
      <Trash2 size={16} />
      <span>{loading ? 'Deleting...' : 'Delete Post'}</span>
    </button>
  )
}
