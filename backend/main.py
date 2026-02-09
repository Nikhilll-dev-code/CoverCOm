from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
from scipy.io import wavfile
import base64
import io

app = FastAPI()

# IMPORTANT: Allows React (localhost:5173) to talk to FastAPI (localhost:8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def generate_tone(freq, duration=1.5):
    sample_rate = 44100
    t = np.linspace(0, duration, int(sample_rate * duration))
    # Create a sine wave with a smooth fade-out (envelope)
    wave = 0.5 * np.sin(2 * np.pi * freq * t) * np.exp(-2 * t)
    return (wave * 32767).astype(np.int16)

@app.post("/generate")
async def generate_music(data: dict):
    mood = data.get("mood", "happy")
    
    # Logic: Mathematical mapping of emotions to frequencies
    if mood == "happy":
        # C Major Chord (Bright)
        notes = [261.63, 329.63, 392.00]
    else:
        # C Minor Chord (Melancholy)
        notes = [261.63, 311.13, 392.00]
    
    # Sum the waves to create a chord
    chord_audio = sum(generate_tone(n) for n in notes)
    
    # Save to a memory buffer (no physical file needed)
    byte_io = io.BytesIO()
    wavfile.write(byte_io, 44100, chord_audio)
    
    # Encode to Base64 to send to React
    encoded_audio = base64.b64encode(byte_io.getvalue()).decode('utf-8')
    
    return {"audio_data": encoded_audio}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)