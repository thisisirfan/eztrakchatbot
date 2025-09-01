import React, { useState, useEffect } from 'react';
import { ChatWidgetProps, ChatMessage } from '../types';

const formatMessageContent = (content: string) => {
  return content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>');
};

// Simple mock chat for demonstration since we can't install dependencies yet
export const ChatWidget: React.FC<ChatWidgetProps> = ({
  apiBaseUrl,
  apiKey,
  position = 'bottom-right',
  bottom = '20px',
  right = '20px',
  left = '20px',
  primaryColor = '#3b82f6',
  title = 'Support Chat',
  placeholder = 'Type your message...',
  initialMessage = 'Hello! How can we help you today?',
  onMessageSent,
  onMessageReceived,
  onOpen,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSize, setChatSize] = useState({ width: 380, height: 500 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    if (initialMessage) {
      const welcomeMessage: ChatMessage = {
        id: '1',
        content: initialMessage,
        sender: 'agent',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [initialMessage]);

  // Drag resize functionality
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;
      
      const newWidth = Math.max(320, Math.min(800, resizeStart.width - deltaX));
      const newHeight = Math.max(400, Math.min(700, resizeStart.height - deltaY));
      
      setChatSize({ width: newWidth, height: newHeight });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, resizeStart]);

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: chatSize.width,
      height: chatSize.height,
    });
  };

  const handleToggle = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    
    if (newIsOpen) {
      onOpen?.();
    } else {
      onClose?.();
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    onMessageSent?.(userMessage);

    // Mock API call
    try {
      const response = await fetch(`${apiBaseUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
        },
        body: JSON.stringify({
          instructions_file: "instructions.txt",
          prompt: userMessage.content,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Create structured message content
        let content = '';
        let hasTable = false;
        
        if (data.analysis) {
          content += `**Analysis:** ${data.analysis}`;
        }
        
        if (data.results && Array.isArray(data.results) && data.results.length > 0) {
          hasTable = true;
          if (content) content += '\n\n';
          
          // Create proper HTML table
          const headers = Object.keys(data.results[0]);
          let tableHtml = '<table style="width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 12px;">';
          
          // Table header
          tableHtml += '<thead><tr style="background-color: #f8f9fa;">';
          headers.forEach(header => {
            tableHtml += `<th style="padding: 8px; text-align: left; font-weight: 600; border: 1px solid #e5e7eb;">${header}</th>`;
          });
          tableHtml += '</tr></thead>';
          
          // Table body
          tableHtml += '<tbody>';
          data.results.forEach((row: any) => {
            tableHtml += '<tr>';
            headers.forEach(header => {
              const cellValue = row[header] || '';
              tableHtml += `<td style="padding: 8px; border: 1px solid #f3f4f6;">${cellValue}</td>`;
            });
            tableHtml += '</tr>';
          });
          tableHtml += '</tbody></table>';
          
          content += tableHtml;
        }
        
        if (!content) {
          content = data.data?.content || data.message || 'Thank you for your message!';
        }
        
        const agentMessage: ChatMessage = {
          id: Date.now().toString(),
          content: content,
          sender: 'agent',
          timestamp: new Date(),
        };
        
        // Add metadata to identify structured content
        (agentMessage as any).hasTable = hasTable;
        
        setTimeout(() => {
          setMessages(prev => [...prev, agentMessage]);
          onMessageReceived?.(agentMessage);
          setIsLoading(false);
        }, 1000);
      } else {
        // Handle HTTP errors
        let errorMessage = 'Sorry, something went wrong. Please try again.';
        
        if (response.status === 401) {
          errorMessage = '🔐 Authentication failed. Please check your API key.';
        } else if (response.status === 403) {
          errorMessage = '🚫 Access denied. You don\'t have permission to access this service.';
        } else if (response.status === 404) {
          errorMessage = '❓ Service not found. Please check the API URL.';
        } else if (response.status === 429) {
          errorMessage = '⏳ Too many requests. Please wait a moment and try again.';
        } else if (response.status >= 500) {
          errorMessage = '🔧 Server error. Our team has been notified. Please try again later.';
        } else {
          // Try to get error message from response
          try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorData.error || `Error ${response.status}: ${response.statusText}`;
          } catch {
            errorMessage = `Error ${response.status}: ${response.statusText}`;
          }
        }
        
        const errorAgentMessage: ChatMessage = {
          id: Date.now().toString(),
          content: errorMessage,
          sender: 'agent',
          timestamp: new Date(),
        };
        
        setTimeout(() => {
          setMessages(prev => [...prev, errorAgentMessage]);
          setIsLoading(false);
        }, 500);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      
      // Handle network and other errors
      let networkErrorMessage = '🌐 Connection failed. Please check your internet connection and try again.';
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        networkErrorMessage = '🌐 Unable to connect to the server. Please check the API URL and your internet connection.';
      } else if (error instanceof Error) {
        networkErrorMessage = `❌ ${error.message}`;
      }
      
      const networkErrorAgentMessage: ChatMessage = {
        id: Date.now().toString(),
        content: networkErrorMessage,
        sender: 'agent',
        timestamp: new Date(),
      };
      
      setTimeout(() => {
        setMessages(prev => [...prev, networkErrorAgentMessage]);
        setIsLoading(false);
      }, 500);
    }
  };

  return (
    <div style={{
      '--chat-brand': primaryColor,
      '--chat-accent': primaryColor,
    } as React.CSSProperties}>
      {/* Chat Bubble */}
      <button
        onClick={handleToggle}
        style={{
          position: 'fixed',
          bottom: bottom,
          [position === 'bottom-left' ? 'left' : 'right']: position === 'bottom-left' ? left : right,
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: primaryColor,
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          zIndex: 9999,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        {isOpen ? '×' : '💬'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: `calc(${bottom} + 70px)`,
            [position === 'bottom-left' ? 'left' : 'right']: position === 'bottom-left' ? left : right,
            width: window.innerWidth < 420 ? 'calc(100vw - 40px)' : `${chatSize.width}px`,
            height: `${chatSize.height}px`,
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 9998,
            animation: 'slideUp 0.3s ease-out',
            transition: 'width 0.3s ease, height 0.3s ease',
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: primaryColor,
              color: 'white',
              padding: '16px',
              borderRadius: '12px 12px 0 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>
                {title}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>
                We're here to help
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '20px',
                padding: '4px 8px',
                borderRadius: '4px',
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  display: 'flex',
                  justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    backgroundColor: message.sender === 'user' ? primaryColor : '#f3f4f6',
                    color: message.sender === 'user' ? 'white' : '#111827',
                    fontSize: '14px',
                    lineHeight: '1.4',
                  }}
                >
                  {message.sender === 'agent' && (message.content.includes('**') || message.content.includes('<table>')) ? (
                    <div 
                      style={{
                        maxWidth: '100%',
                        overflow: 'auto',
                      }}
                      dangerouslySetInnerHTML={{ 
                        __html: message.content.includes('<table>') ? 
                          message.content :
                          formatMessageContent(message.content)
                      }} 
                    />
                  ) : (
                    message.content
                  )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div
                  style={{
                    padding: '8px 12px',
                    borderRadius: '12px',
                    backgroundColor: '#f3f4f6',
                    color: '#6b7280',
                    fontSize: '14px',
                    fontStyle: 'italic',
                  }}
                >
                  Agent is typing...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ padding: '16px', borderTop: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={placeholder}
                disabled={isLoading}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                style={{
                  padding: '8px 16px',
                  backgroundColor: primaryColor,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  opacity: isLoading || !inputValue.trim() ? 0.5 : 1,
                }}
              >
                Send
              </button>
            </div>
          </div>

          {/* Resize Handles */}
          {window.innerWidth >= 420 && (
            <>
              {/* Top-left resize handle */}
              <div
                onMouseDown={handleResizeStart}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '20px',
                  height: '20px',
                  cursor: 'nw-resize',
                  background: 'transparent',
                  zIndex: 1,
                }}
                title="Drag to resize"
              />
              
              {/* Left resize handle */}
              <div
                onMouseDown={handleResizeStart}
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: 0,
                  width: '5px',
                  height: 'calc(100% - 40px)',
                  cursor: 'w-resize',
                  background: 'transparent',
                  zIndex: 1,
                }}
              />
              
              {/* Top resize handle */}
              <div
                onMouseDown={handleResizeStart}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '20px',
                  width: 'calc(100% - 40px)',
                  height: '5px',
                  cursor: 'n-resize',
                  background: 'transparent',
                  zIndex: 1,
                }}
              />
            </>
          )}
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};