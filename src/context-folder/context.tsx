import { createContext, useState, useContext, useEffect } from "react";

const spotifyContext = createContext<any>(null)

export function  SpotifyProvider ({children}:any) {
const [isHappy, setIsHappy] = useState(false)
  const [albums, setAlbums] = useState<any[]>([]);
  const [tracks, setTracks] = useState<any[]>([]);
  const[selectedMood, setSelectedMood] = useState<string>()
  const [accessToken, setAccessToken] = useState<string | null>(null);
    const [isPlaying, setIsPlaying] = useState(false)

  const MOOD_QUERY_MAP: Record<string, string> = {
    happy: "upbeat playlist",
    calm: "relaxing acoustic",
    energetic: "workout hits",
    reflective: "soft piano",
    melancholy: "sad songs",
    focused: "study beats",
  };

  /*this is the call fir the spotify api*/
 useEffect(()=>{
async function fetchSpotifyToken()  {
const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID
const clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET
    try{
    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
         'Authorization': 'Basic ' + btoa(clientId + ':' + clientSecret)
      },
      body: 'grant_type=client_credentials'
    });

  if (!tokenResponse.ok) {
      const errText = await tokenResponse.text();
       throw new Error(`Token request failed: ${errText}`);
    }

const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;
     setAccessToken(accessToken)
  } catch (error) {
    console.error('fetch spotify error:', error);
  }
}

 fetchSpotifyToken();
 },[]);
 
 /*get the songs*/
  async function fetchTracksByMood(mood: string) {
    if (!accessToken) return;

    const query = MOOD_QUERY_MAP[mood];
    try {
      const res = await fetch(
        `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      const data = await res.json();
      setTracks(data.tracks?.items || []);
      setSelectedMood(mood);
    } catch (error) {
      console.error("Error fetching tracks:", error);
    }
  }
/*value section*/

const value ={
isHappy,
setIsHappy,
albums,
fetchTracksByMood,
tracks,
setAlbums,
setTracks,
selectedMood,
setSelectedMood,
isPlaying, 
setIsPlaying,

  }
 return(
    <>
    <spotifyContext.Provider value={value}>
        {children}
    </spotifyContext.Provider>
    </>
)
}
export function useSpotify() {
  const context = useContext(spotifyContext);
  if (!context) {
    throw new Error('useSpotify must be used within SpotifyProvider');
  }
  return context;

}