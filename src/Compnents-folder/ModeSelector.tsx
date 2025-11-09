import Focused from "../assets/ahmed-zayan-tcIjymGMp0U-unsplash.jpg"
import Energetic from "../assets/clay-banks-POzx_amnWJw-unsplash.jpg"
import Melancholy from "../assets/raquel-raq-mMk3B6TbU7E-unsplash.jpg"
import Happy from "../assets/jacqueline-munguia-1pAwJiCD60c-unsplash.jpg"
import Reflective from "../assets/john-thomas-1X44gGxVgFc-unsplash.jpg"
import Calm from "../assets/javardh-FL6rma2jePU-unsplash.jpg"

interface Mood {
  id: string
  name: string
  image: string
}
const MOODS: Mood[] = [
  {
    id: "happy",
    name: "Happy",
    image: Happy,
  },
  {
    id: "calm",
    name: "Calm",
    image: Calm,
  },
  {
    id: "energetic",
    name: "Energetic",
    image: Energetic,
  },
  {
    id: "reflective",
    name: "Reflective",
    image: Reflective,
  },
  {
    id: "melancholy",
    name: "Melancholy",
    image: Melancholy,
  },
  {
    id: "focused",
    name: "Focused",
    image:Focused,
  },
]

interface MoodSelectorProps {
  selectedMood: string | null
  onSelectMood: (mood: string) => void
}

export function MoodSelector({ selectedMood, onSelectMood }: MoodSelectorProps) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-5xl font-bold mb-8 text-white text-balance">How are you feeling today?</h2>

        <div className="grid grid-cols-2 gap-4">
          {MOODS.map((mood) => (
            <button
              key={mood.id}
              onClick={() => onSelectMood(mood.id)}
              className="relative h-32 rounded-2xl overflow-hidden group transition-all duration-300 hover:scale-105"
            >
              <img
                src={mood.image || "/placeholder.svg"}
                alt={mood.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

              {/* Selected indicator */}
              {selectedMood === mood.id && <div className="absolute inset-0 ring-2 ring-blue-500 rounded-2xl"></div>}

              <span className="absolute bottom-3 left-3 text-white font-semibold text-sm">{mood.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
