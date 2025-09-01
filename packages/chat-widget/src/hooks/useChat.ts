import { useState, useEffect, useCallback, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ChatMessage, ChatSession, TypingStatus } from '../types';
import { ChatAPI } from '../utils/api';

interface UseChatOptions {
  apiBaseUrl: string;
  apiKey?: string;
  onMessageReceived?: (message: ChatMessage) => void;
  onMessageSent?: (message: ChatMessage) => void;
  initialMessage?: string;
}

export const useChat = ({
  apiBaseUrl,
  apiKey,
  onMessageReceived,
  onMessageSent,
  initialMessage,
}: UseChatOptions) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<ChatSession | null>(null);
  const [typingStatus, setTypingStatus] = useState<TypingStatus>({ isTyping: false });
  const [isConnected, setIsConnected] = useState(false);
  
  const apiRef = useRef<ChatAPI | null>(null);

  // Initialize API and session
  useEffect(() => {
    const initializeChat = async () => {
      try {
        apiRef.current = new ChatAPI(apiBaseUrl, apiKey);
        const response = await apiRef.current.initializeSession();
        
        if (response.success) {
          const newSession: ChatSession = {
            id: apiRef.current.getSessionId(),
            startTime: new Date(),
            lastActivity: new Date(),
          };
          setSession(newSession);
          setIsConnected(true);
          
          // Add initial message if provided
          if (initialMessage) {
            const welcomeMessage: ChatMessage = {
              id: uuidv4(),
              content: initialMessage,
              sender: 'agent',
              timestamp: new Date(),
              type: 'text',
            };
            setMessages([welcomeMessage]);
          }
        } else {
          setError(response.error || 'Failed to initialize chat');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize chat');
      }
    };

    initializeChat();

    // Cleanup on unmount
    return () => {
      if (apiRef.current) {
        apiRef.current.endSession();
      }
    };
  }, [apiBaseUrl, apiKey, initialMessage]);

  const sendMessage = useCallback(async (content: string) => {
    if (!apiRef.current || !session || !content.trim()) return;

    const userMessage: ChatMessage = {
      id: uuidv4(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
    };

    // Add user message immediately
    setMessages(prev => [...prev, userMessage]);
    setError(null);
    setIsLoading(true);

    // Show typing indicator
    setTypingStatus({ isTyping: true });

    try {
      // Send message to API
      const response = await apiRef.current.sendMessage(userMessage);
      
      if (response.success && response.data) {
        // Create agent response message
        const agentMessage: ChatMessage = {
          id: uuidv4(),
          content: response.data.content || 'Thank you for your message. How can I help you?',
          sender: 'agent',
          timestamp: new Date(),
          type: 'text',
        };

        // Add agent message after a brief delay for better UX
        setTimeout(() => {
          setMessages(prev => [...prev, agentMessage]);
          setTypingStatus({ isTyping: false });
          onMessageReceived?.(agentMessage);
        }, 1000);

        // Update session activity
        setSession(prev => prev ? {
          ...prev,
          lastActivity: new Date(),
        } : null);

        onMessageSent?.(userMessage);
      } else {
        throw new Error(response.error || 'Failed to send message');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
      setTypingStatus({ isTyping: false });
      
      // Add error message
      const errorMessage: ChatMessage = {
        id: uuidv4(),
        content: 'Sorry, I encountered an error. Please try again.',
        sender: 'agent',
        timestamp: new Date(),
        type: 'text',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [session, onMessageReceived, onMessageSent]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    if (initialMessage) {
      const welcomeMessage: ChatMessage = {
        id: uuidv4(),
        content: initialMessage,
        sender: 'agent',
        timestamp: new Date(),
        type: 'text',
      };
      setMessages([welcomeMessage]);
    }
  }, [initialMessage]);

  const retryLastMessage = useCallback(() => {
    const lastUserMessage = messages
      .slice()
      .reverse()
      .find(msg => msg.sender === 'user');
    
    if (lastUserMessage) {
      sendMessage(lastUserMessage.content);
    }
  }, [messages, sendMessage]);

  return {
    messages,
    sendMessage,
    clearMessages,
    retryLastMessage,
    isLoading,
    error,
    session,
    typingStatus,
    isConnected,
  };
};