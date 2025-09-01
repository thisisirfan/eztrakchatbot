import React, { useState } from 'react';

interface CodeExampleProps {
  primaryColor: string;
  accentColor: string;
  position: string;
  title: string;
  apiUrl: string;
}

export const CodeExample: React.FC<CodeExampleProps> = ({
  primaryColor,
  accentColor,
  position,
  title,
  apiUrl,
}) => {
  const [copied, setCopied] = useState(false);

  const npmInstallCode = `npm install @eztrakchatbot/chat-widget`;

  const reactCode = `import React from 'react';
import { ChatWidget } from '@eztrakchatbot/chat-widget';

function App() {
  return (
    <div>
      <h1>Your App Content</h1>
      
      <ChatWidget
        apiBaseUrl="${apiUrl}"
        position="${position}"
        primaryColor="${primaryColor}"
        accentColor="${accentColor}"
        title="${title}"
        subtitle="We're here to help"
        placeholder="Type your message..."
        initialMessage="Hello! How can we help you today?"
        onMessageSent={(message) => console.log('Message sent:', message)}
        onMessageReceived={(message) => console.log('Message received:', message)}
        onOpen={() => console.log('Chat opened')}
        onClose={() => console.log('Chat closed')}
      />
    </div>
  );
}

export default App;`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Integration Code</h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-700">1. Install Package</h4>
            <button
              onClick={() => copyToClipboard(npmInstallCode)}
              className="text-xs text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
            <code>{npmInstallCode}</code>
          </pre>
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-700">2. Add to Your React App</h4>
            <button
              onClick={() => copyToClipboard(reactCode)}
              className="text-xs text-blue-600 hover:text-blue-800"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto max-h-64">
            <code>{reactCode}</code>
          </pre>
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-800 mb-2">📝 API Integration</h4>
        <p className="text-sm text-blue-700">
          The widget expects your API to handle POST requests to the following endpoints:
        </p>
        <ul className="text-sm text-blue-700 mt-2 space-y-1">
          <li>• <code>/chat/init</code> - Initialize chat session</li>
          <li>• <code>/chat/message</code> - Send/receive messages</li>
          <li>• <code>/chat/upload</code> - File uploads (optional)</li>
          <li>• <code>/chat/history</code> - Message history</li>
          <li>• <code>/chat/end</code> - End session</li>
        </ul>
      </div>
    </div>
  );
};