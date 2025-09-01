import React from 'react';
import clsx from 'clsx';

interface ChatBubbleProps {
  onClick: () => void;
  isOpen: boolean;
  position: 'bottom-right' | 'bottom-left';
  className?: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  onClick,
  isOpen,
  position,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'chat-bubble animate-bounce-in',
        {
          'left': position === 'bottom-left',
        },
        className
      )}
      aria-label={isOpen ? 'Close chat' : 'Open chat'}
    >
      {isOpen ? (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 6L6 18M6 6l12 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
};