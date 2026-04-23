import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { Post } from '@/types';

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="glass rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group flex flex-col h-full border border-border/50">
      {post.image_url ? (
        <div className="h-48 w-full overflow-hidden">
          <img 
            src={post.image_url} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="h-48 w-full bg-gradient-to-br from-primary/20 to-blue-900/20 flex items-center justify-center">
          <span className="text-primary text-opacity-50 text-4xl">📝</span>
        </div>
      )}
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h2>
        </div>
        
        <p className="text-muted text-sm line-clamp-3 mb-6 flex-grow">
          {post.summary || (post.body.length > 100 ? post.body.substring(0, 100) + '...' : post.body)}
        </p>
        
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-border/50">
          <div className="text-xs text-muted">
            <span className="font-medium text-foreground/80">{post.author?.name || 'Unknown Author'}</span>
            <span className="mx-2">•</span>
            {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
          </div>
          
          <Link 
            href={`/posts/${post.id}`}
            className="text-primary text-sm font-medium hover:text-primary-hover flex items-center gap-1 group/link"
          >
            Read more
            <span className="transition-transform group-hover/link:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
