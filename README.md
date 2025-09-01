# Chat Support Widget

A production-ready, embeddable support chat widget for React applications. Built with React 18, TypeScript, Tailwind CSS, and @chatscope/chat-ui-kit-react.

## Features

- 🚀 **Production Ready** - Built with TypeScript and comprehensive error handling
- 🎨 **Highly Customizable** - Colors, position, branding, and CSS variables
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🔌 **REST API Integration** - Built-in API client with retry logic and error handling
- 🎪 **Embeddable Widget** - Drop-in component that works anywhere
- 💎 **Style Isolation** - CSS isolation prevents conflicts with existing styles
- ⚡ **Smooth Animations** - Beautiful transitions and typing indicators
- 🔧 **Developer Friendly** - Comprehensive TypeScript types and callbacks

## Quick Start

### Installation

```bash
npm install @eztrakchatbot/chat-widget
```

### Basic Usage

```tsx
import React from 'react';
import { ChatWidget } from '@eztrakchatbot/chat-widget';

function App() {
  return (
    <div>
      <h1>Your App Content</h1>
      
      <ChatWidget
        apiBaseUrl="https://your-api.com"
        title="Support Chat"
        subtitle="We're here to help"
        placeholder="Type your message..."
        initialMessage="Hello! How can we help you today?"
      />
    </div>
  );
}

export default App;
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `apiBaseUrl` | `string` | - | **Required.** Base URL for your chat API |
| `apiKey` | `string` | - | Optional API key for authentication |
| `position` | `'bottom-right' \\| 'bottom-left'` | `'bottom-right'` | Widget position |
| `primaryColor` | `string` | `'#3b82f6'` | Primary theme color |
| `accentColor` | `string` | `'#1d4ed8'` | Accent theme color |
| `backgroundColor` | `string` | `'#ffffff'` | Background color |
| `foregroundColor` | `string` | `'#111827'` | Text color |
| `borderRadius` | `string` | `'0.5rem'` | Border radius |
| `title` | `string` | `'Support Chat'` | Widget title |
| `subtitle` | `string` | - | Widget subtitle |
| `placeholder` | `string` | `'Type your message...'` | Input placeholder |
| `initialMessage` | `string` | - | Initial message from agent |
| `onMessageSent` | `(message: ChatMessage) => void` | - | Callback when user sends message |
| `onMessageReceived` | `(message: ChatMessage) => void` | - | Callback when agent message received |
| `onOpen` | `() => void` | - | Callback when widget opens |
| `onClose` | `() => void` | - | Callback when widget closes |

## API Integration

The widget expects your API to handle the following endpoints:

### POST `/chat/init`
Initialize a new chat session.

**Request:**
```json
{
  "sessionId": "uuid",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sessionId": "uuid",
    "userId": "optional-user-id"
  }
}
```

### POST `/chat/message`
Send a message and receive agent response.

**Request:**
```json
{
  "sessionId": "uuid",
  "message": {
    "id": "uuid",
    "content": "User message",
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

### GET `/chat/history?sessionId=uuid&limit=50`
Get message history for a session.

### POST `/chat/upload`
Upload files (optional).

### POST `/chat/end`
End the chat session.

## Development

### Project Structure

```
├── packages/
│   ├── chat-widget/     # Main widget library
│   └── demo/           # Demo application
├── package.json        # Root package.json with workspaces
├── tsconfig.json      # Shared TypeScript config
└── tailwind.config.js # Shared Tailwind config
```

### Getting Started

1. **Clone and install:**
   ```bash
   git clone <repository>
   cd chat-support-widget
   npm install
   ```

2. **Start development:**
   ```bash
   npm run dev  # Starts demo app
   ```

3. **Build packages:**
   ```bash
   npm run build        # Build both packages
   npm run build:widget # Build widget only
   npm run build:demo   # Build demo only
   ```

4. **Lint and format:**
   ```bash
   npm run lint
   npm run format
   ```

### Building the Widget

The widget is built as a library that can be imported into any React application:

```bash
cd packages/chat-widget
npm run build
```

This creates:
- `dist/index.js` - UMD build
- `dist/index.esm.js` - ES modules build
- `dist/index.d.ts` - TypeScript declarations

## Customization

### CSS Variables

The widget uses CSS variables that can be customized:

```css
:root {
  --chat-brand: #3b82f6;
  --chat-accent: #1d4ed8;
  --chat-radius: 0.5rem;
  --chat-bg: #ffffff;
  --chat-fg: #111827;
}
```

### Advanced Styling

For advanced customization, you can override the widget's CSS classes:

```css
.chat-widget-container {
  /* Custom styles */
}

.chat-bubble {
  /* Custom bubble styles */
}

.chat-window {
  /* Custom window styles */
}
```

## TypeScript Support

The package includes comprehensive TypeScript definitions:

```tsx
import { ChatMessage, ChatWidgetProps, ApiResponse } from '@eztrakchatbot/chat-widget';

const handleMessage = (message: ChatMessage) => {
  console.log(`${message.sender}: ${message.content}`);
};
```

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For issues and questions, please visit our [GitHub Issues](https://github.com/your-repo/issues) page.
