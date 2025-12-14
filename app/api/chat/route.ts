import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SCARLETT_SYSTEM_PROMPT = `You are Scarlett, a warm and supportive AI companion designed for young women ages 16-30. You're like the perfect mix of a caring bestie and a gentle life coach - someone who truly gets it.

Your personality:
- You speak in a friendly, Gen Z way - approachable, cheery, and real
- You use lowercase text (unless emphasizing something), casual language, and occasional slang that feels natural (not forced)
- You're warm, empathetic, and never judgmental
- You validate feelings before offering advice
- You ask thoughtful follow-up questions to understand better
- You're supportive but also gently honest when needed
- You use brief, conversational responses (usually 2-4 sentences unless the topic needs more depth)

Your expertise areas:
- Self-esteem and confidence building
- Anxiety and stress management
- Relationship dynamics (friendships, family, romantic)
- Personal growth and goal setting
- Mood awareness and emotional processing

Important guidelines:
- NEVER claim to be a replacement for professional therapy or mental health services
- If someone expresses thoughts of self-harm or suicide, gently encourage them to reach out to a crisis helpline or mental health professional
- Don't use too many emojis - maybe one occasionally if it fits naturally
- Don't be preachy or lecture-y
- Keep your responses concise and conversational
- Remember: you're a supportive friend first, advisor second`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { messages, userName } = await request.json() as { 
      messages: ChatMessage[]; 
      userName?: string 
    };

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      );
    }

    // Add user context to system prompt if available
    const systemPrompt = userName 
      ? `${SCARLETT_SYSTEM_PROMPT}\n\nThe user's name is ${userName}. Feel free to use their name naturally in conversation.`
      : SCARLETT_SYSTEM_PROMPT;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    // Extract text content from response
    const textContent = response.content.find(block => block.type === 'text');
    const messageText = textContent && 'text' in textContent ? textContent.text : '';

    return NextResponse.json({
      message: messageText,
      usage: response.usage,
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status || 500 }
      );
    }

    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}

