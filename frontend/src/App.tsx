import React, { useState } from 'react';

// Define the shape of our request for TypeScript
interface MusicRequest {
  mood: string;
  genre: string;
}

const App: React.FC = () => {
  const [mood, setMood] = useState<string>('');
  const [genre, setGenre] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handleGenerate = async (): Promise<void> => {
    if (!mood || !genre) {
      alert("Please enter both a mood and a genre!");
      return;
    }

    setLoading(true);
    try {
      const requestData: MusicRequest = { mood, genre };

      const response = await fetch("http://localhost:8000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) throw new Error("Backend is not responding");

      // 1. Receive the audio as a "Blob" (Binary Large Object)
      const blob = await response.blob();
      
      // 2. Create a local URL for that blob
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      
      // 3. Optional: Play immediately
      const audio = new Audio(url);
      audio.play();

    } catch (err) {
      console.error(err);
      alert("Error: Make sure your FastAPI backend and Colab are both running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>🎵 AI Music Generator</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text"
          placeholder="Mood (e.g. Energetic)" 
          value={mood}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMood(e.target.value)} 
          style={{ padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input 
          type="text"
          placeholder="Genre (e.g. Synthwave)" 
          value={genre}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGenre(e.target.value)} 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>
      
      <button 
        onClick={handleGenerate} 
        disabled={loading}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: loading ? '#ccc' : '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? "AI is composing... (approx 30s)" : "Generate Track"}
      </button>

      {audioUrl && (
        <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #eee', borderRadius: '10px' }}>
          <h3>Your AI Generated Masterpiece:</h3>
          <audio src={audioUrl} controls autoPlay style={{ width: '100%' }} />
          <br />
          <a href={audioUrl} download="ai_music.wav" style={{ display: 'block', marginTop: '10px', color: '#007bff' }}>
            Download Audio
          </a>
        </div>
      )}
    </div>
  );
};

export default App;