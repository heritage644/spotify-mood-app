"use client"

import { useState } from "react"
import { PlayButton } from "./play-button"

interface PlaylistProps {
  mood: string
}

interface Track {
  id: string
  title: string
  artist: string
  duration: string
  plays: number
}

const PLAYLISTS: Record<string, Track[]> = {
  happy: [
    { id: "1", title: "Good as Hell", artist: "Lizzo", duration: "3:34", plays: 2400 },
    { id: "2", title: "Walking on Sunshine", artist: "Katrina & The Waves", duration: "3:43", plays: 1890 },
    { id: "3", title: "Walking on Air", artist: "Kerli", duration: "3:24", plays: 1600 },
    { id: "4", title: "Shut Up and Dance", artist: "Walk the Moon", duration: "3:43", plays: 2200 },
    { id: "5", title: "Don't Stop Me Now", artist: "Queen", duration: "3:37", plays: 3200 },
  ],
  sad: [
    { id: "1", title: "Someone Like You", artist: "Adele", duration: "3:45", plays: 5200 },
    { id: "2", title: "The Night We Met", artist: "Lord Huron", duration: "3:59", plays: 2100 },
    { id: "3", title: "Hurt", artist: "Johnny Cash", duration: "3:36", plays: 2890 },
    { id: "4", title: "Mad World", artist: "Gary Jules", duration: "3:07", plays: 3100 },
  ],
  energetic: [
    { id: "1", title: "Blinding Lights", artist: "The Weeknd", duration: "3:20", plays: 4500 },
    { id: "2", title: "Energy", artist: "Aitch", duration: "2:48", plays: 1800 },
    { id: "3", title: "Power", artist: "Kanye West", duration: "4:50", plays: 3200 },
    { id: "4", title: "Lose Yourself", artist: "Eminem", duration: "5:26", plays: 4100 },
  ],
  chill: [
    { id: "1", title: "Sunset", artist: "The Midnight", duration: "3:45", plays: 1200 },
    { id: "2", title: "Strobe Lights", artist: "Luke Christopher", duration: "3:22", plays: 890 },
    { id: "3", title: "Comfortable", artist: "Dayseeker", duration: "3:58", plays: 1600 },
    { id: "4", title: "Come Down", artist: "Anderson .Paak", duration: "2:34", plays: 2100 },
  ],
  focus: [
    { id: "1", title: "Concentration Music", artist: "Brain Wave", duration: "4:12", plays: 3300 },
    { id: "2", title: "Deep Focus", artist: "Spotify Playlist", duration: "3:45", plays: 2200 },
    { id: "3", title: "Flow State", artist: "Lo-fi Hip Hop", duration: "3:33", plays: 2800 },
    { id: "4", title: "Study Beats", artist: "Chill Music", duration: "4:05", plays: 1900 },
  ],
  romantic: [
    { id: "1", title: "At Last", artist: "Etta James", duration: "3:23", plays: 4200 },
    { id: "2", title: "Perfect", artist: "Ed Sheeran", duration: "3:53", plays: 3900 },
    { id: "3", title: "All of Me", artist: "John Legend", duration: "4:08", plays: 3600 },
    { id: "4", title: "Stand By Me", artist: "Ben E. King", duration: "3:20", plays: 2800 },
  ],
}

export function Playlist({ mood }: PlaylistProps) {
  const [playing, setPlaying] = useState<string | null>(null)
  const tracks = PLAYLISTS[mood] || []

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Your Playlist</h2>
        <p className="text-muted-foreground">{tracks.length} tracks perfectly curated for this mood</p>
      </div>

      <div className="space-y-2">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            className="group flex items-center gap-4 p-4 rounded-xl hover:bg-card/50 transition-colors duration-200 border border-transparent hover:border-border"
          >
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
              <PlayButton
                isPlaying={playing === track.id}
                onClick={() => setPlaying(playing === track.id ? null : track.id)}
              />
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{track.title}</p>
              <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
            </div>

            <div className="flex-shrink-0 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="hidden sm:inline">{track.plays.toLocaleString()} plays</span>
              <span className="font-mono">{track.duration}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
        <p className="text-center text-sm text-muted-foreground">
          💡 Tip: Create a custom playlist by liking your favorite tracks
        </p>
      </div>
    </section>
  )
}
