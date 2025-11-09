import { useState, useEffect } from "react"

interface PlayButtonProps {
  isPlaying: boolean
  onClick: () => void
}

export function PlayButton({ isPlaying, onClick }: PlayButtonProps) {
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    if (isPlaying) {
      setAnimating(true)
    }
  }, [isPlaying])

  return (
    <button
      onClick={onClick}
      className="w-8 h-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center transition-all duration-200 hover:scale-110"
    >
      {isPlaying ? (
        <div className="flex gap-1">
          <div className={`w-0.5 h-3 bg-primary-foreground ${animating ? "animate-pulse" : ""}`}></div>
          <div
            className={`w-0.5 h-5 bg-primary-foreground ${animating ? "animate-pulse animation-delay-100" : ""}`}
          ></div>
          <div
            className={`w-0.5 h-3 bg-primary-foreground ${animating ? "animate-pulse animation-delay-200" : ""}`}
          ></div>
        </div>
      ) : (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </button>
  )
}
