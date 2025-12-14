'use client';

import { motion } from 'framer-motion';

export default function DemoPreview() {
  return (
    <div className="relative bg-muted rounded-3xl p-8 md:p-12 overflow-hidden">
      {/* Demo container */}
      <div className="flex flex-col items-center justify-center min-h-[400px] relative">
        {/* Status text */}
        <p className="text-foreground/50 text-sm mb-8">listening...</p>
        
        {/* Animated Scarlett circle */}
        <motion.div
          className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-primary"
          animate={{
            scale: [1, 1.1, 1],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Demo response */}
        <motion.p 
          className="text-center text-foreground/80 mt-8 max-w-md text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          hey bestie, sounds like you&apos;re going through it rn. 
          <br />
          wanna talk about what&apos;s on your mind?
        </motion.p>
        
        {/* Audio wave indicator */}
        <div className="flex items-center gap-1 mt-8">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 bg-foreground/20 rounded-full"
              animate={{
                height: [8, Math.random() * 24 + 8, 8],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.05,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Control buttons */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button className="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center hover:border-primary transition-colors">
          <span className="text-lg">🔊</span>
        </button>
        <button className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center hover:bg-primary/10 transition-colors">
          <div className="w-5 h-5 bg-primary rounded-sm" />
        </button>
        <button className="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center hover:border-primary transition-colors">
          <span className="text-lg">✕</span>
        </button>
      </div>
    </div>
  );
}

