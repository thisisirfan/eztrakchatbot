# 📖 Chat Widget Usage Guide

## 🚀 Quick Start

### Method 1: NPM Package (Recommended for React Apps)

```bash
npm install @eztrakchatbot/chat-widget
```

```tsx
import React from 'react';
import { ChatWidget } from '@eztrakchatbot/chat-widget';

function App() {
  return (
    <div>
      {/* Your app content */}
      <h1>My Website</h1>
      
      {/* Chat Widget - Simple Integration */}
      <ChatWidget
        apiBaseUrl="https://your-chat-api.com"
        title="Customer Support"
        primaryColor="#6366f1"
      />
    </div>
  );
}
```

### Method 2: CDN (For Any Website)

```html
<!DOCTYPE html>
<html>
<head>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
    <!-- Your website content -->
    <h1>My Website</h1>
    
    <!-- Chat Widget Container -->
    <div id="chat-widget"></div>
    
    <script type="text/babel">
        // Include the ChatWidget component code here
        // (See integration-example.html for full code)
        
        ReactDOM.render(
            React.createElement(ChatWidget, {
                apiBaseUrl: 'https://your-chat-api.com',
                title: 'Support Chat',
                primaryColor: '#3b82f6'
            }),
            document.getElementById('chat-widget')
        );
    </script>
</body>
</html>
```

## ⚙️ Configuration Options

### Basic Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `apiBaseUrl` | `string` | **Required** | Your chat API base URL |
| `apiKey` | `string` | `undefined` | Optional API authentication key |
| `title` | `string` | `"Support Chat"` | Widget header title |
| `subtitle` | `string` | `"We're here to help"` | Widget header subtitle |
| `placeholder` | `string` | `"Type your message..."` | Message input placeholder |
| `initialMessage` | `string` | `"Hello! How can we help you today?"` | First message from agent |

### Styling Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `position` | `'bottom-right' \| 'bottom-left'` | `'bottom-right'` | Widget position on screen |
| `primaryColor` | `string` | `'#3b82f6'` | Main theme color (bubble, header, user messages) |
| `accentColor` | `string` | `'#1d4ed8'` | Accent color for hover states |
| `backgroundColor` | `string` | `'#ffffff'` | Widget background color |
| `foregroundColor` | `string` | `'#111827'` | Text color |
| `borderRadius` | `string` | `'0.5rem'` | Border radius for rounded corners |

### Event Callbacks

| Property | Type | Description |
|----------|------|-------------|
| `onMessageSent` | `(message: ChatMessage) => void` | Called when user sends a message |
| `onMessageReceived` | `(message: ChatMessage) => void` | Called when agent responds |
| `onOpen` | `() => void` | Called when chat window opens |
| `onClose` | `() => void` | Called when chat window closes |

## 🎨 Customization Examples

### Different Color Themes

```tsx
// Corporate Blue
<ChatWidget
  apiBaseUrl="https://api.example.com"
  primaryColor="#1e40af"
  accentColor="#1d4ed8"
  title="Business Support"
/>

// Modern Purple
<ChatWidget
  apiBaseUrl="https://api.example.com"
  primaryColor="#7c3aed"
  accentColor="#6d28d9"
  title="Help Center"
/>

// Success Green
<ChatWidget
  apiBaseUrl="https://api.example.com"
  primaryColor="#059669"
  accentColor="#047857"
  title="Customer Care"
/>
```

### Position Variants

```tsx
// Bottom Left
<ChatWidget
  apiBaseUrl="https://api.example.com"
  position="bottom-left"
  title="Support"
/>

// Custom Styling
<ChatWidget
  apiBaseUrl="https://api.example.com"
  className="my-custom-chat"
  style={{ zIndex: 99999 }}
/>
```

### Event Handling

```tsx
<ChatWidget
  apiBaseUrl="https://api.example.com"
  onMessageSent={(message) => {
    console.log('User sent:', message.content);
    // Track analytics, etc.
  }}
  onMessageReceived={(message) => {
    console.log('Agent replied:', message.content);
    // Show notifications, etc.
  }}
  onOpen={() => {
    console.log('Chat opened');
    // Analytics tracking
  }}
  onClose={() => {
    console.log('Chat closed');
    // Save state, etc.
  }}
/>
```

## 🔌 API Integration

Your backend API needs to handle these endpoints:

### 1. Initialize Session
```
POST /chat/init
Content-Type: application/json

{
  "sessionId": "uuid-v4-string",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sessionId": "uuid-v4-string",
    "userId": "optional-user-id"
  }
}
```

### 2. Send Message
```
POST /chat/message
Content-Type: application/json
Authorization: Bearer YOUR_API_KEY (optional)

{
  "sessionId": "uuid-v4-string",
  "message": {
    "id": "message-uuid",
    "content": "User message text",
    "sender": "user",
    "timestamp": "2024-01-01T00:00:00Z",
    "type": "text"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "content": "Agent response message",
    "type": "text"
  }
}
```

### 3. Get History (Optional)
```
GET /chat/history?sessionId=uuid&limit=50
Authorization: Bearer YOUR_API_KEY (optional)
```

### 4. End Session (Optional)
```
POST /chat/end
Content-Type: application/json

{
  "sessionId": "uuid-v4-string",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## 🎯 Real-World Integration Examples

### E-commerce Website
```tsx
import { ChatWidget } from '@eztrakchatbot/chat-widget';

function EcommerceApp() {
  const handleSupportMessage = (message) => {
    // Track support interactions for analytics
    analytics.track('support_message_sent', {
      content: message.content,
      userId: currentUser.id,
    });
  };

  return (
    <div>
      {/* Your e-commerce content */}
      
      <ChatWidget
        apiBaseUrl="https://support-api.mystore.com"
        apiKey={process.env.REACT_APP_CHAT_API_KEY}
        title="Shopping Help"
        subtitle="Questions about orders?"
        primaryColor="#f59e0b"
        initialMessage="Hi! I can help you with orders, returns, and product questions. What do you need help with?"
        onMessageSent={handleSupportMessage}
      />
    </div>
  );
}
```

### SaaS Application
```tsx
function SaaSApp() {
  return (
    <div>
      {/* Your SaaS dashboard */}
      
      <ChatWidget
        apiBaseUrl="https://chat.mysaas.com/api/v1"
        apiKey={user.chatToken}
        title="Technical Support"
        subtitle="We're here 24/7"
        primaryColor="#8b5cf6"
        position="bottom-left"
        initialMessage="Hello! I'm here to help with technical questions, account issues, or feature requests."
        onOpen={() => {
          // Track support engagement
          mixpanel.track('support_chat_opened');
        }}
      />
    </div>
  );
}
```

### Blog/Content Website
```html
<!-- Simple HTML integration -->
<script type="text/babel">
  ReactDOM.render(
    React.createElement(ChatWidget, {
      apiBaseUrl: 'https://blog-support.example.com',
      title: 'Questions?',
      subtitle: 'Ask about our content',
      primaryColor: '#10b981',
      initialMessage: 'Hi! Have questions about our articles or want to suggest topics? I\'m here to help!'
    }),
    document.getElementById('support-chat')
  );
</script>
```

## 🎨 Advanced Styling

### CSS Variables
Override default theme with CSS variables:

```css
:root {
  --chat-brand: #6366f1;      /* Primary color */
  --chat-accent: #4f46e5;     /* Accent/hover color */
  --chat-radius: 1rem;        /* Border radius */
  --chat-bg: #ffffff;         /* Background color */
  --chat-fg: #111827;         /* Text color */
}
```

### Custom CSS Classes
```css
.my-custom-chat .chat-bubble {
  width: 70px;
  height: 70px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.my-custom-chat .chat-window {
  border: 2px solid #e5e7eb;
}
```

### Dark Theme Example
```tsx
<ChatWidget
  apiBaseUrl="https://api.example.com"
  backgroundColor="#1f2937"
  foregroundColor="#f9fafb"
  primaryColor="#6366f1"
  title="Night Support"
/>
```

## 🔧 TypeScript Support

Full TypeScript definitions included:

```tsx
import { ChatMessage, ChatWidgetProps, ApiResponse } from '@eztrakchatbot/chat-widget';

interface MyAppProps {
  supportConfig: ChatWidgetProps;
}

const MyApp: React.FC<MyAppProps> = ({ supportConfig }) => {
  const handleNewMessage = (message: ChatMessage) => {
    console.log(`New ${message.sender} message: ${message.content}`);
  };

  return (
    <ChatWidget
      {...supportConfig}
      onMessageReceived={handleNewMessage}
    />
  );
};
```

## 📱 Mobile Responsive

The widget automatically adapts to mobile screens:
- **Desktop:** Fixed 380x500px window
- **Mobile:** Full-screen minus margins
- **Tablet:** Responsive sizing
- **Touch-friendly:** Large tap targets

## 🛡️ Security Considerations

```tsx
// Environment-based API configuration
const chatConfig = {
  apiBaseUrl: process.env.NODE_ENV === 'production' 
    ? 'https://chat-api.yoursite.com'
    : 'http://localhost:3001',
  apiKey: process.env.REACT_APP_CHAT_API_KEY, // Store securely
};

<ChatWidget {...chatConfig} />
```

## 🚨 Troubleshooting

### Widget Not Appearing
- Check console for React errors
- Verify API endpoint is accessible
- Ensure CSS isn't being overridden

### API Connection Issues
- Test API endpoints manually
- Check CORS configuration
- Verify API key authentication

### Styling Conflicts
- Use CSS variables for theme overrides
- Add custom className for specific targeting
- Check browser DevTools for CSS conflicts

## 📞 Support

- **Demo Issues:** Check `simple-server.js` is running
- **Integration Help:** See `integration-example.html` 
- **Customization:** Modify CSS variables or props
- **API Setup:** Follow the API endpoint specifications above

Your chat widget is ready to deploy! 🎉