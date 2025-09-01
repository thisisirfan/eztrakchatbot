import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
  ConversationHeader,
  Avatar,
} from '@chatscope/chat-ui-kit-react';
import { ChatMessage, TypingStatus } from '../types';
import { TypingIndicator } from './TypingIndicator';

interface ChatWindowProps {
  isOpen: boolean;
  position: 'bottom-right' | 'bottom-left';
  title: string;
  subtitle?: string;
  placeholder: string;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onClose: () => void;
  isLoading: boolean;
  error: string | null;
  typingStatus: TypingStatus;
  className?: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  isOpen,
  position,
  title,
  subtitle,
  placeholder,
  messages,
  onSendMessage,
  onClose,
  isLoading,
  error,
  typingStatus,
  className,
}) => {
  const messageListRef = useRef<any>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = (innerHtml: string, textContent: string) => {
    if (textContent.trim() && !isLoading) {
      onSendMessage(textContent.trim());
    }
  };

  return (
    <div
      className={clsx(
        'chat-window animate-slide-up',
        {
          'left': position === 'bottom-left',
        },
        className
      )}
    >
      <MainContainer>
        <ChatContainer>
          <ConversationHeader>
            <ConversationHeader.Back onClick={onClose} />
            <Avatar
              src=""
              name="Support"
              className="bg-white/20"
            />
            <ConversationHeader.Content
              userName={title}
              info={subtitle}
            />
          </ConversationHeader>
          
          <MessageList
            ref={messageListRef}
            typingIndicator={
              <TypingIndicator isVisible={typingStatus.isTyping} />
            }
          >
            {messages.map((message) => (
              <Message
                key={message.id}
                model={{
                  message: message.content,
                  sentTime: message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                  sender: message.sender === 'user' ? 'User' : 'Support Agent',
                  direction: message.sender === 'user' ? 'outgoing' : 'incoming',
                  position: 'single',
                }}
              >
                {message.sender === 'agent' && (
                  <Avatar
                    src=""
                    name="Support"
                    size="sm"
                  />
                )}
              </Message>
            ))}
            
            {error && (
              <div className="p-3 mx-3 mb-2 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </div>
              </div>
            )}
          </MessageList>
          
          <MessageInput
            placeholder={placeholder}
            onSend={handleSend}
            disabled={isLoading}
            attachButton={false}
          />
        </ChatContainer>
      </MainContainer>
    </div>
  );
};