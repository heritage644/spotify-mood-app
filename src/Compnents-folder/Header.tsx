export function Header() {
  return (
    <header className="relative z-20 px-4 sm:px-6 lg:px-8 py-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-lg font-bold text-white">◀</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Moodwave</h1>
          </div>

          <button className="w-10 h-10 rounded-full bg-muted hover:bg-muted/80 transition-colors flex items-center justify-center">
            <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
