export async function generateTrack(data: { mood: string; genre: string; tempo: number; style: string }) {
  const response = await fetch("http://127.0.0.1:8000/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to reach the AI Backend");
  }

  // This converts the stream into an audio file the browser can play
  const blob = await response.blob();
  return blob;
}