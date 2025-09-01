const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Store sessions and messages in memory (for demo purposes)
const sessions = new Map();
const messages = new Map();

// Mock responses for demonstration
const mockResponses = [
  "Thank you for contacting support! I'm here to help you.",
  "I understand your concern. Let me look into this for you.",
  "That's a great question! Here's what I can tell you...",
  "I'd be happy to assist you with that. Can you provide more details?",
  "Based on what you've described, I recommend the following steps...",
  "Is there anything else I can help you with today?",
];

// Initialize chat session
app.post('/chat/init', (req, res) => {
  const { sessionId } = req.body;
  
  sessions.set(sessionId, {
    id: sessionId,
    startTime: new Date(),
    lastActivity: new Date(),
  });
  
  messages.set(sessionId, []);
  
  console.log(`📱 New chat session initialized: ${sessionId}`);
  
  res.json({
    success: true,
    data: {
      sessionId,
      userId: `user-${Date.now()}`,
    },
  });
});

// Handle chat messages
app.post('/chat/message', (req, res) => {
  const { sessionId, message } = req.body;
  
  if (!sessions.has(sessionId)) {
    return res.status(404).json({
      success: false,
      error: 'Session not found',
    });
  }
  
  // Store user message
  const sessionMessages = messages.get(sessionId) || [];
  sessionMessages.push(message);
  messages.set(sessionId, sessionMessages);
  
  console.log(`💬 Message from ${message.sender}: ${message.content}`);
  
  // Simulate processing delay
  setTimeout(() => {
    // Generate mock agent response
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    
    const agentMessage = {
      id: `agent-${Date.now()}`,
      content: randomResponse,
      sender: 'agent',
      timestamp: new Date().toISOString(),
      type: 'text',
    };
    
    sessionMessages.push(agentMessage);
    messages.set(sessionId, sessionMessages);
    
    console.log(`🤖 Agent response: ${agentMessage.content}`);
    
    res.json({
      success: true,
      data: {
        content: agentMessage.content,
        type: 'text',
      },
    });
  }, 1000 + Math.random() * 2000); // Random delay 1-3 seconds
});

// Get message history
app.get('/chat/history', (req, res) => {
  const { sessionId, limit = 50 } = req.query;
  
  if (!sessions.has(sessionId)) {
    return res.status(404).json({
      success: false,
      error: 'Session not found',
    });
  }
  
  const sessionMessages = messages.get(sessionId) || [];
  const limitedMessages = sessionMessages.slice(-parseInt(limit));
  
  res.json({
    success: true,
    data: {
      messages: limitedMessages,
    },
  });
});

// End chat session
app.post('/chat/end', (req, res) => {
  const { sessionId } = req.body;
  
  if (sessions.has(sessionId)) {
    sessions.delete(sessionId);
    messages.delete(sessionId);
    console.log(`📴 Chat session ended: ${sessionId}`);
  }
  
  res.json({
    success: true,
  });
});

// File upload endpoint (optional)
app.post('/chat/upload', (req, res) => {
  // Mock file upload response
  res.json({
    success: true,
    data: {
      url: 'https://example.com/uploaded-file.jpg',
      fileName: 'example.jpg',
    },
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Mock Chat API server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available:`);
  console.log(`   POST /chat/init - Initialize session`);
  console.log(`   POST /chat/message - Send message`);
  console.log(`   GET  /chat/history - Get history`);
  console.log(`   POST /chat/upload - Upload file`);
  console.log(`   POST /chat/end - End session`);
});

module.exports = app;