export default function DashboardLoading() {
  return (
    <div className="max-w-6xl mx-auto py-12 animate-pulse">
      <div className="glass rounded-3xl p-8 mb-12 border border-border/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4">
            <div className="h-10 bg-secondary/50 rounded-lg w-64" />
            <div className="h-6 bg-secondary/50 rounded-lg w-48" />
          </div>
          <div className="h-12 bg-secondary/50 rounded-xl w-48" />
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-secondary/50 rounded-lg w-32" />
          <div className="h-6 bg-secondary/50 rounded-full w-20" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-2xl h-[400px] flex flex-col border border-border/50">
              <div className="h-48 bg-secondary/30" />
              <div className="p-6 space-y-4 flex-1">
                <div className="h-6 bg-secondary/50 rounded-lg w-3/4" />
                <div className="space-y-2">
                  <div className="h-4 bg-secondary/50 rounded-lg w-full" />
                  <div className="h-4 bg-secondary/50 rounded-lg w-5/6" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
