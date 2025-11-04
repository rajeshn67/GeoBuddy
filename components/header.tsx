export function Header() {
  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">GeoBuddy-Crime Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Real-time crime statistics and safety metrics</p>
          </div>
        </div>
      </div>
    </header>
  )
}
