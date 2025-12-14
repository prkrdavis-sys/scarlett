'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import ScarlettCircle from '@/components/ScarlettCircle';
import ChatInput from '@/components/ChatInput';
import PaginatedMessage from '@/components/PaginatedMessage';
import { signOut, getUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase';

interface FloatingMessage {
  id: string;
  content: string;
  type: 'user' | 'assistant';
}

interface HistoryMessage {
  role: 'user' | 'assistant';
  content: string;
  created_at?: string;
}

export default function ChatPage() {
  const router = useRouter();
  const [scarlettState, setScarlettState] = useState<'idle' | 'thinking' | 'speaking'>('idle');
  const [scarlettResponse, setScarlettResponse] = useState<string>('');
  const [userMessage, setUserMessage] = useState<FloatingMessage | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messageHistory, setMessageHistory] = useState<HistoryMessage[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    loadUserAndConversation();
  }, []);

  const loadUserAndConversation = async () => {
    const { user } = await getUser();
    if (user) {
      const displayName = user.user_metadata?.display_name;
      setUserName(displayName || 'friend');
      
      const supabase = createClient();
      
      // Try to get the latest conversation
      const { data: conversations } = await supabase
        .from('conversations')
        .select('id')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1);

      if (conversations && conversations.length > 0) {
        setConversationId(conversations[0].id);
        
        // Load message history for context
        const { data: savedMessages } = await supabase
          .from('messages')
          .select('*')
          .eq('conversation_id', conversations[0].id)
          .order('created_at', { ascending: true });

        if (savedMessages) {
          setMessageHistory(savedMessages.map(m => ({
            role: m.role as 'user' | 'assistant',
            content: m.content,
            created_at: m.created_at,
          })));
        }
      } else {
        // Create new conversation
        const { data: newConversation } = await supabase
          .from('conversations')
          .insert({ user_id: user.id })
          .select()
          .single();
        
        if (newConversation) {
          setConversationId(newConversation.id);
        }
      }
    }
  };

  const handleSendMessage = async (content: string) => {
    // Clear previous response when sending new message
    setScarlettResponse('');
    
    // Show user message floating above input (centered)
    const userMsg: FloatingMessage = {
      id: Date.now().toString(),
      content,
      type: 'user',
    };
    setUserMessage(userMsg);
    
    // Add to history for context
    const newHistory = [...messageHistory, { role: 'user' as const, content }];
    setMessageHistory(newHistory);
    
    // Pop out user message after 2 seconds
    setTimeout(() => {
      setUserMessage(null);
    }, 2000);

    setScarlettState('thinking');

    try {
      // Save user message to database
      const supabase = createClient();
      if (conversationId) {
        await supabase.from('messages').insert({
          conversation_id: conversationId,
          role: 'user',
          content,
        });
      }

      // Call chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory,
          userName,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantContent = data.message;

      // Add assistant response to history
      setMessageHistory(prev => [...prev, { role: 'assistant', content: assistantContent }]);

      // Save assistant message to database
      if (conversationId) {
        await supabase.from('messages').insert({
          conversation_id: conversationId,
          role: 'assistant',
          content: assistantContent,
        });
      }

      // Show Scarlett's response - stays until next message
      setScarlettState('speaking');
      setScarlettResponse(assistantContent);

      // Return to idle after a moment, but keep the response visible
      setTimeout(() => {
        setScarlettState('idle');
      }, 2000);

    } catch (error) {
      console.error('Error:', error);
      setScarlettState('speaking');
      setScarlettResponse("oops, something went wrong on my end. wanna try again?");
      
      setTimeout(() => {
        setScarlettState('idle');
      }, 2000);
    }
  };

  const handleLogout = async () => {
    await signOut();
    router.push('/');
  };

  const handleNewConversation = async () => {
    const { user } = await getUser();
    if (user) {
      const supabase = createClient();
      const { data: newConversation } = await supabase
        .from('conversations')
        .insert({ user_id: user.id })
        .select()
        .single();
      
      if (newConversation) {
        setConversationId(newConversation.id);
        setMessageHistory([]);
        setScarlettResponse('');
        setScarlettState('idle');
      }
    }
  };

  return (
    <main className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Header - no border */}
      <header className="bg-white px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary">scarlett</h1>
          <button
            onClick={handleNewConversation}
            className="text-sm text-foreground/60 hover:text-primary transition-colors"
          >
            + new chat
          </button>
        </div>
        <div className="flex items-center gap-4">
          {/* Chat history icon */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="text-foreground/60 hover:text-primary transition-colors"
            title="Chat history"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
          <button
            onClick={handleLogout}
            className="text-sm text-foreground/60 hover:text-foreground transition-colors"
          >
            log out
          </button>
        </div>
      </header>

      {/* Main area with Scarlett always centered - fixed layout */}
      <div className="flex-1 flex items-center justify-center relative px-6">
        {/* Fixed size container to prevent any layout shifts */}
        <div className="relative flex flex-col items-center">
          {/* The always-visible Scarlett circle */}
          <ScarlettCircle 
            state={scarlettState} 
            response=""
          />
          
          {/* Scarlett's response - positioned to the left */}
          <AnimatePresence>
            {scarlettResponse && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute top-0 right-[65%] w-64 md:w-80 z-20"
              >
                <div className="bg-primary/80 border-2 border-primary text-foreground px-5 py-4 rounded-2xl rounded-br-md shadow-lg">
                  <PaginatedMessage content={scarlettResponse} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Idle prompt - absolutely positioned to not affect layout */}
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <AnimatePresence>
              {scarlettState === 'idle' && !scarlettResponse && (
                <motion.p
                  key="idle-prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-foreground/60"
                >
                  hey {userName || 'there'}! what&apos;s on your mind?
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Input area with user message floating directly above */}
      <div className="bg-white px-4 pb-4 relative">
        {/* User message - offset to the right to not cover thinking dots */}
        <AnimatePresence>
          {userMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ 
                opacity: 0, 
                scale: 1.3,
                transition: { duration: 0.15 }
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              className="absolute bottom-full left-[58%] -translate-x-1/2 mb-3 max-w-[80%] md:max-w-md z-10"
            >
              <div className="bg-primary text-foreground px-5 py-3 rounded-2xl shadow-lg text-center">
                <p className="leading-relaxed">{userMessage.content}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <ChatInput 
          onSend={handleSendMessage} 
          disabled={scarlettState === 'thinking'}
        />
      </div>

      {/* Chat History Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/30 z-40"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-80 md:w-96 bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* Drawer header */}
              <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                <h2 className="font-bold text-lg">chat history</h2>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-foreground/60 hover:text-foreground transition-colors"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              
              {/* Drawer content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messageHistory.length === 0 ? (
                  <p className="text-foreground/50 text-center py-8">
                    no messages yet. start chatting!
                  </p>
                ) : (
                  messageHistory.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] px-4 py-2 rounded-xl text-sm ${
                          message.role === 'user'
                            ? 'bg-primary text-foreground rounded-br-md'
                            : 'bg-muted text-foreground rounded-bl-md'
                        }`}
                      >
                        <p className="leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
