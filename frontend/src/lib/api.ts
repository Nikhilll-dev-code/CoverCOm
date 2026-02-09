/**
 * API Configuration and Service Methods
 * This file handles all communication between the React Frontend 
 * and the FastAPI backend running on Google Colab.
 */

// 1. UPDATE THIS URL with your active Colab link from LocalTunnel
export const BASE_URL = "https://ten-rules-think.loca.lt";

/**
 * Checks if the backend is reachable.
 * Used by the ConnectionStatus component to show 'Online/Offline'.
 */
export const checkHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${BASE_URL}/`, {
      method: "GET",
      headers: {
        "Bypass-Tunnel-Reminder": "true",
      },
    });
    // If the backend returns a 200 OK, the connection is active
    return response.ok;
  } catch (err) {
    console.warn("Health check failed: Backend is unreachable.");
    return false;
  }
};

/**
 * Sends the music generation request to the AI model.
 * @param mood - The selected emotional profile (e.g., 'happy', 'mysterious')
 * @param genre - The musical style (e.g., 'Electronic', 'Lofi')
 */
export const generateMusic = async (mood: string, genre?: string) => {
  const response = await fetch(`${BASE_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Bypass-Tunnel-Reminder": "true",
    },
    // We send both mood and genre to the backend
    body: JSON.stringify({ 
      mood: mood.toLowerCase(), 
      genre: genre?.toLowerCase() || "ambient" 
    }),
  });

  if (!response.ok) {
    throw new Error("Cloud Engine unreachable. Ensure Colab is running.");
  }

  const data = await response.json();
  
  // Return the data which should include { audio_data: "base64_string_here" }
  return data;
};