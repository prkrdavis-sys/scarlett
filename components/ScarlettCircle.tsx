'use client';

import { motion, AnimatePresence, type Transition } from 'framer-motion';

interface ScarlettCircleProps {
  state: 'idle' | 'thinking' | 'speaking';
  response?: string;
}

export default function ScarlettCircle({ state }: ScarlettCircleProps) {
  // Continuous animation that never resets - completely independent of state
  const circleAnimation = {
    scale: [1, 1.08, 1],
    x: [0, 20, -15, 0],
    y: [0, -12, 8, 0],
  };

  const circleTransition: Transition = {
    duration: 6,
    repeat: Infinity,
    ease: 'easeInOut',
  };

  return (
    <div className="flex flex-col items-center justify-center h-[320px] md:h-[380px]">
      {/* Spacer to maintain layout */}
      <div className="h-6 mb-6" />

      {/* The animated circle container - continuous animation, never resets */}
      <motion.div
        className="relative"
        animate={circleAnimation}
        transition={circleTransition}
      >
        {/* Outer glow layer */}
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/30 blur-2xl"
          animate={{
            scale: [1.3, 1.5, 1.3],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Inner glow - closest to circle */}
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/40 blur-xl"
          animate={{
            scale: [1.1, 1.25, 1.1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Ripple effect - only during speaking */}
        <AnimatePresence>
          {state === 'speaking' && (
            <motion.div
              key="speaking-ripple"
              className="absolute inset-0 rounded-full bg-primary/20 border-2 border-primary/60"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                scale: { duration: 0.8, ease: 'easeOut' },
                opacity: { duration: 0.8, ease: 'easeOut' },
              }}
            />
          )}
        </AnimatePresence>

        {/* Thinking ripples - subtle */}
        <AnimatePresence>
          {state === 'thinking' && (
            <motion.div
              key="thinking-ripples"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <motion.div
                className="absolute inset-0 rounded-full border border-primary/30"
                initial={{ scale: 1, opacity: 0.4 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border border-primary/20"
                initial={{ scale: 1, opacity: 0.3 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: 0.5,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Main circle with gradient */}
        <motion.div 
          className="w-40 h-40 md:w-52 md:h-52 rounded-full relative z-10 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #FFC0CB 0%, #FFB6C1 50%, #FF91A4 100%)',
            boxShadow: '0 10px 40px rgba(255, 182, 193, 0.4), inset 0 -5px 20px rgba(255, 145, 164, 0.3)',
          }}
        >
          {/* Surface ripples during speaking */}
          <AnimatePresence>
            {state === 'speaking' && (
              <motion.div
                key="surface-ripples"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%)',
                  }}
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 70% 60%, rgba(255,255,255,0.25) 0%, transparent 40%)',
                  }}
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: [0.4, 0, 0.2, 1],
                    delay: 0.2,
                  }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 50% 80%, rgba(255,255,255,0.2) 0%, transparent 35%)',
                  }}
                  animate={{
                    opacity: [0.15, 0.4, 0.15],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: [0.4, 0, 0.2, 1],
                    delay: 0.4,
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Inner highlight - always visible */}
          <div 
            className="absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/40 z-20"
            style={{
              filter: 'blur(10px)',
            }}
          />
          
          {/* Secondary highlight */}
          <div 
            className="absolute top-8 left-10 w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/50 z-20"
            style={{
              filter: 'blur(6px)',
            }}
          />
        </motion.div>

      </motion.div>

      {/* Bottom status - shows idle text or thinking dots */}
      <div className="h-8 mt-4 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {state === 'idle' && (
            <motion.p
              key="idle-status"
              className="text-foreground/50 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              ready to chat...
            </motion.p>
          )}
          {state === 'thinking' && (
            <motion.div 
              key="thinking-dots"
              className="flex gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
