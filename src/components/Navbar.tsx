import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { LogOut } from 'lucide-react';
import { logout } from '@/actions/auth';

export default async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  let userDetails = null;
  if (user) {
    const { data } = await supabase.from('users').select('role, name').eq('id', user.id).single();
    userDetails = data;
  }

  const isAuthorOrAdmin = userDetails?.role === 'author' || userDetails?.role === 'admin';

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border glass">
      <div className="container mx-auto px-4 max-w-6xl h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            AuraBlog
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Home
          </Link>
          
          {user ? (
            <>
              {isAuthorOrAdmin && (
                <Link href="/posts/create" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
                  Create Post
                </Link>
              )}
              <Link href="/dashboard" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <form action={logout}>
                <button type="submit" className="flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </form>
            </>
          ) : (
            <Link href="/login" className="text-sm font-medium bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-full transition-colors">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
