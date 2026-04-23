export default function PostLoading() {
  return (
    <div className="max-w-4xl mx-auto py-12 animate-pulse">
      <div className="mb-8 flex justify-between items-center">
        <div className="h-4 bg-secondary/50 rounded w-24" />
        <div className="flex gap-3">
          <div className="h-10 bg-secondary/50 rounded-xl w-32" />
          <div className="h-10 bg-secondary/50 rounded-xl w-32" />
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-border/50 shadow-2xl">
        <div className="w-full h-[400px] bg-secondary/30" />
        
        <div className="p-8 md:p-12 space-y-6">
          <div className="h-12 bg-secondary/50 rounded-lg w-3/4" />
          
          <div className="flex items-center gap-4 py-6 border-y border-border/50">
            <div className="w-12 h-12 rounded-full bg-secondary/50" />
            <div className="space-y-2">
              <div className="h-4 bg-secondary/50 rounded w-32" />
              <div className="h-3 bg-secondary/50 rounded w-24" />
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <div className="h-4 bg-secondary/50 rounded w-full" />
            <div className="h-4 bg-secondary/50 rounded w-full" />
            <div className="h-4 bg-secondary/50 rounded w-5/6" />
            <div className="h-4 bg-secondary/50 rounded w-full" />
            <div className="h-4 bg-secondary/50 rounded w-4/5" />
          </div>
        </div>
      </div>
    </div>
  )
}
