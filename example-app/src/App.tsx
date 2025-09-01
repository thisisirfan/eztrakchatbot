import React, { useState } from 'react';
import { ChatWidget } from '../../packages/chat-widget/src/components/ChatWidget';

// Configure your API URL and key from environment variables
const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL || 'http://localhost:3001';
const CHAT_API_KEY = import.meta.env.VITE_CHAT_API_KEY || '';

function App() {
  const [apiUrl, setApiUrl] = useState(CHAT_API_URL);
  const [apiKey, setApiKey] = useState(CHAT_API_KEY);
  const [showConfig, setShowConfig] = useState(true);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, sans-serif',
    }}>
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '20px 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <h1 style={{ color: 'white', margin: 0, fontSize: '24px' }}>
            Eztrak Chat Widget
          </h1>
          <button
            onClick={() => setShowConfig(!showConfig)}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            {showConfig ? 'Hide Config' : 'Show Config'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: '40px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* API Configuration Panel */}
          {showConfig && (
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              marginBottom: '40px',
            }}>
              <h2 style={{ margin: '0 0 20px 0', color: '#111827' }}>
                🔧 Chat Widget Configuration
              </h2>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px',
                  fontSize: '14px',
                }}>
                  API Base URL:
                </label>
                <input
                  type="url"
                  value={apiUrl}
                  onChange={(e) => setApiUrl(e.target.value)}
                  placeholder="https://your-chat-api.com"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px',
                  fontSize: '14px',
                }}>
                  API Key (Optional):
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your API key..."
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
              
              <div style={{
                background: '#f0f9ff',
                border: '1px solid #bae6fd',
                borderRadius: '8px',
                padding: '16px',
                fontSize: '14px',
                color: '#0c4a6e',
              }}>
                <strong>💡 Quick Test:</strong> Use <code>http://localhost:3001</code> to test with the mock API server, or enter your own API URL and API key above.
              </div>
            </div>
          )}

          {/* API Status */}
          <div style={{
            background: apiUrl.includes('localhost:3001') ? '#d1fae5' : '#fef3c7',
            border: `1px solid ${apiUrl.includes('localhost:3001') ? '#6ee7b7' : '#fcd34d'}`,
            borderRadius: '12px',
            padding: '20px',
            marginTop: '30px',
            textAlign: 'center',
          }}>
            <div style={{
              color: apiUrl.includes('localhost:3001') ? '#065f46' : '#92400e',
              fontSize: '16px',
              fontWeight: '600',
            }}>
              {apiUrl.includes('localhost:3001') 
                ? '🟢 Using Mock API Server' 
                : '🟡 Using Custom API URL'
              }
            </div>
            <div style={{
              color: apiUrl.includes('localhost:3001') ? '#047857' : '#b45309',
              fontSize: '14px',
              marginTop: '8px',
            }}>
              {apiUrl.includes('localhost:3001')
                ? 'Mock server provides realistic chat responses for testing'
                : 'Make sure your API server is running and accessible'
              }
            </div>
          </div>
        </div>
      </main>

      {/* Chat Widget Integration */}
      <ChatWidget
        apiBaseUrl={apiUrl}
        apiKey={apiKey || undefined}
        position="bottom-right"
        primaryColor="#3b82f6"
        title="Customer Support"
        placeholder="Ask us anything..."
        initialMessage="Hello! Welcome to our app. How can I help you today? 😊"
        onMessageSent={(message) => {
          console.log('📤 Message sent:', message);
        }}
        onMessageReceived={(message) => {
          console.log('📥 Message received:', message);
        }}
        onOpen={() => {
          console.log('🎯 Chat opened');
        }}
        onClose={() => {
          console.log('📴 Chat closed');
        }}
      />

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default App;