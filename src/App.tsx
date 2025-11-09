import { useState } from "react"
import { MoodSelector } from "./Compnents-folder/ModeSelector"
import { Header } from "./Compnents-folder/Header" 
import { useEffect } from "react"
import { Player } from "./Compnents-folder/player"

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <Header />

      <div className="relative z-10">
        <MoodSelector selectedMood={selectedMood} onSelectMood={setSelectedMood} />

        {selectedMood && <div className="h-32"></div>}

        {selectedMood && <Player mood={selectedMood} />}
      </div>
    </main>
  )
}