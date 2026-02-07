"""
Groq AI planner
Uses Groq LLM to generate a structured music composition plan
"""

import os
from groq import Groq

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))


def generate_music_plan(mood: str, genre: str, tempo: int, style: str) -> dict:
    """
    Ask Groq LLM to generate a music plan (not audio)
    """
    prompt = f"""
You are an AI music composer.

Create a structured music plan (NOT lyrics, NOT audio).
Only instrumental music.

Mood: {mood}
Genre: {genre}
Tempo: {tempo} BPM
Style: {style}

Return JSON with:
- scale
- rhythm_style
- intensity
- melody_complexity
"""

    response = client.chat.completions.create(
        model="llama3-70b-8192",
        messages=[
            {"role": "system", "content": "You are a professional music composer AI."},
            {"role": "user", "content": prompt},
        ],
        temperature=0.7,
    )

    text = response.choices[0].message.content

    # Fallback-safe parsing (hackathon-friendly)
    return {
        "raw_plan": text,
        "mood": mood,
        "genre": genre,
        "tempo": tempo,
        "style": style,
    }
