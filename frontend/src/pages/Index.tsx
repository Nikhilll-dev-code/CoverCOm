import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualizerBars from '../components/VisualizerBars';

const Index = () => {
  const [mood, setMood] = useState('mysterious');
  const [genre, setGenre] = useState('Electronic');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const moods = [
    { id: 'happy', icon: '😊', label: 'happy' },
    { id: 'sad', icon: '😟', label: 'sad' },
    { id: 'energetic', icon: '⚡', label: 'energetic' },
    { id: 'calm', icon: '🧘', label: 'calm' },
    { id: 'mysterious', icon: '🌌', label: 'mysterious' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      // Using your localtunnel URL from api.ts
      const response = await fetch("https://itchy-rats-stay.loca.lt/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Bypass-Tunnel-Reminder": "true" },
        body: JSON.stringify({ mood, genre }),
      });
      const data = await response.json();
      
      if (data.audio_data) {
        const base64Audio = `data:audio/wav;base64,${data.audio_data}`;
        // Navigate to result page with the data just like your photo shows
        navigate('/result', { state: { audioUrl: base64Audio, mood, genre } });
      }
    } catch (err) {
      alert("Cloud Engine unreachable. Check Colab link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-white font-sans selection:bg-indigo-500/30 flex flex-col items-center justify-center p-4">
      <header className="text-center mb-12">
        <h1 className="text-6xl font-black tracking-tighter text-indigo-500 mb-2">CoverComposer</h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-xs font-bold">Generative AI Music Studio</p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl relative">
        {/* Left Console: Controls */}
        <div className="bg-[#1a1d2b] p-10 rounded-[2rem] border border-white/5 shadow-2xl">
          <section className="mb-10">
            <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-6">Mood</h3>
            <div className="grid grid-cols-3 gap-3">
              {moods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMood(m.id)}
                  className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${
                    mood === m.id ? 'bg-[#3b3f8c] border-indigo-400' : 'bg-[#252a3d] border-transparent hover:border-white/10'
                  }`}
                >
                  <span className="text-xl mb-1">{m.icon}</span>
                  <span className="text-[10px] font-bold uppercase">{m.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-4">Genre</h3>
            <div className="flex flex-wrap gap-2">
              {['Pop', 'Rock', 'Jazz', 'Electronic', 'Classical'].map((g) => (
                <button key={g} onClick={() => setGenre(g)}
                  className={`px-5 py-2 rounded-full text-[10px] font-bold transition-all ${
                    genre === g ? 'bg-indigo-500 text-white' : 'bg-[#252a3d] text-gray-400'
                  }`}>
                  {g}
                </button>
              ))}
            </div>
          </section>

          <div className="mb-10">
             <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-4">Tempo: 120 BPM</h3>
             <div className="h-1 bg-white/10 rounded-full flex gap-2">
                <div className="h-full bg-white/80 w-1/3 rounded-full"></div>
                <div className="h-full bg-white/80 w-2/3 rounded-full"></div>
             </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 bg-indigo-500 hover:bg-indigo-400 rounded-xl font-black text-lg transition-transform active:scale-95 disabled:opacity-50"
          >
            {loading ? "GENERATING..." : "Generate Music"}
          </button>
        </div>

        {/* Right Console: Visualizer Area */}
        <div className="bg-[#1a1d2b] rounded-[2rem] border border-white/5 flex items-center justify-center relative overflow-hidden group min-h-[400px]">
           <div className="text-center z-10">
              <span className="text-7xl opacity-20 group-hover:opacity-40 transition-opacity">🎵</span>
              {loading && <p className="mt-4 text-indigo-400 animate-pulse font-mono text-xs">AI SYNTHESIZING WAVEFORMS...</p>}
           </div>
           {/* This brings in your animated bars component */}
           <VisualizerBars active={loading} />
        </div>
      </main>
    </div>
  );
};

export default Index;