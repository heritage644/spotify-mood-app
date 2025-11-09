import { useState, useEffect } from "react"
import { useSpotify } from "../context-folder/context"
interface PlayerProps {
  mood: string
}


export function Player({ mood }: PlayerProps) {

  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const {
     isPlaying, 
     setIsPlaying,
     fetchTracksByMood,
     tracks, }
      = useSpotify()
 

   useEffect(() => {
    async function getTracks() {
      await fetchTracksByMood(mood);
    }
    getTracks();
  }, [mood, fetchTracksByMood]);

  useEffect(() => {
    // Once tracks are fetched, pick one (e.g. first track)
    if (tracks.length > 0) {
     setCurrentTrack(tracks[Math.floor(Math.random() * tracks.length)])
;
    }
  }, [tracks]);

  if (!currentTrack) return <p className="text-center text-white">Loading...</p>;
   const duration = "3:45";
  const currentTime = "1:17"
  const progress =
   ((parseInt(currentTime.split(":")[0]) * 60 + parseInt(currentTime.split(":")[1])) /
      (parseInt(duration.split(":")[0]) * 60 + parseInt(duration.split(":")[1]))) *
    100;

  return (
    <section className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
      <div className="max-w-2xl mx-auto flex items-center gap-4">
        {/* Album artwork */}
        <img
          src={tracks.image || "/placeholder.svg"}
          alt={tracks.title}
          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
        />

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold truncate text-sm">{tracks.title}</p>
          <p className="text-muted-foreground text-xs truncate">{tracks.artist}</p>
        </div>

        {/* Play button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white flex items-center justify-center transition-all duration-200 hover:scale-105"
        >
          {isPlaying ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Progress bar */}
        <div className="flex-1 min-w-0 hidden sm:block">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-100"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center mt-1 text-xs text-muted-foreground">
            <span>{tracks.currentTime}</span>
            <span>{tracks.duration}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
