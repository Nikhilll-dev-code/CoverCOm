import { motion } from "framer-motion";

export default function VisualizerBars({ active = false }) {
  return (
    <div className="absolute inset-0 flex gap-1 items-end justify-center opacity-20">
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded"
          animate={{
            height: active ? [10, 60, 20] : 10,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.03,
          }}
        />
      ))}
    </div>
  );
}
