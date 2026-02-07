import os
import io
import requests
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load variables from .env file
load_dotenv()

app = FastAPI()

# Enable CORS so your React frontend can talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For hackathons, allow all. For production, specify your URL.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MusicRequest(BaseModel):
    mood: str
    genre: str

@app.post("/generate")
async def generate_music(req: MusicRequest):
    # Get the URL from your .env file
    colab_url = os.getenv("COLAB_URL")
    
    if not colab_url:
        raise HTTPException(status_code=500, detail="COLAB_URL not set in .env")

    prompt = f"{req.mood} {req.genre}"
    print(f"📡 Forwarding to AI: {prompt}")

    try:
        # Request audio from the Google Colab tunnel
        response = requests.get(f"{colab_url}?prompt={prompt}", timeout=120)
        
        if response.status_code == 200:
            # Send the raw audio data back to React
            return StreamingResponse(io.BytesIO(response.content), media_type="audio/wav")
        else:
            return {"error": "Colab returned an error", "status": response.status_code}
            
    except Exception as e:
        print(f"❌ Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)