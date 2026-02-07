import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateTrack } from "@/lib/api";

export default function Index() {
  const nav = useNavigate();
  const [mood, setMood] = useState("Happy");
  const [genre, setGenre] = useState("Pop");
  const [tempo, setTempo] = useState(120);
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    try {
      setLoading(true);
      console.log("Requesting music...");
      
      const blob = await generateTrack({
        mood,
        genre,
        tempo,
        style: "simple",
      });

      // Create URL and pass it to the result page
      const audioUrl = URL.createObjectURL(blob);
      nav("/result", { state: { audioUrl, mood, genre } });
      
    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Backend not responding. Make sure uvicorn is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 space-y-4 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center">CoverComposer</h1>
      <div className="space-y-4 p-4 border rounded-xl shadow-sm">
        <input value={mood} onChange={(e) => setMood(e.target.value)} placeholder="Mood" className="w-full p-2 border rounded" />
        <input value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Genre" className="w-full p-2 border rounded" />
        <input type="number" value={tempo} onChange={(e) => setTempo(Number(e.target.value))} className="w-full p-2 border rounded" />
        <button 
          onClick={handleGenerate} 
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold disabled:bg-gray-400"
        >
          {loading ? "Generating Music..." : "Generate Music"}
        </button>
      </div>
    </div>
  );
}