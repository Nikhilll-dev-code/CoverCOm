import { useEffect, useRef } from "react";

export default function AudioPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  // This effect forces the audio element to reload when the URL changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [src]);

  return (
    <div className="w-full p-4 bg-gray-100 rounded-xl">
      <p className="text-xs text-gray-500 mb-2 font-mono">Audio Stream Ready</p>
      <audio ref={audioRef} controls className="w-full">
        <source src={src} type="audio/wav" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}