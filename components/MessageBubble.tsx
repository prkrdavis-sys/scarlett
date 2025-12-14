'use client';

import { motion } from 'framer-motion';

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

export default function MessageBubble({ message, isUser, timestamp }: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div
        className={`max-w-[80%] md:max-w-[60%] px-5 py-3 rounded-2xl ${
          isUser
            ? 'bg-primary text-foreground rounded-br-md'
            : 'bg-muted text-foreground rounded-bl-md'
        }`}
      >
        <p className="leading-relaxed">{message}</p>
        {timestamp && (
          <p className={`text-xs mt-1 ${isUser ? 'text-foreground/60' : 'text-foreground/40'}`}>
            {timestamp}
          </p>
        )}
      </div>
    </motion.div>
  );
}

