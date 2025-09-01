# 🚀 React App with Chat Widget

A simple React application demonstrating the chat widget integration.

## 📋 Setup Instructions

### 1. Install Dependencies
```bash
cd example-app
npm install
```

### 2. Configure Your API URL
Open `src/App.tsx` and update the `CHAT_API_URL` constant:

```tsx
// Replace with your actual API URL
const CHAT_API_URL = 'https://your-chat-api.com';
```

### 3. Start the App
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🔧 Quick Test with Mock API

To test immediately without setting up your own API:

1. **Start the mock API server** (from parent directory):
   ```bash
   cd ..
   node simple-server.js
   ```

2. **Use the default URL** `http://localhost:3001` in the app

3. **Test the chat** by clicking the bubble and sending messages

## 🎨 Customization

The app includes a configuration panel where you can:
- ✅ Set your API URL
- ✅ See real-time connection status  
- ✅ Test chat functionality
- ✅ Monitor events in console

## 📱 What You'll See

- **Beautiful React app** with gradient background
- **Chat bubble** in bottom-right corner
- **Smooth animations** when opening/closing chat
- **Real API integration** with your backend
- **Error handling** if API is unavailable
- **Event logging** in browser console

## 🔗 Integration Code

This is how simple it is to add the chat widget to any React app:

```tsx
import { ChatWidget } from './components/ChatWidget';

function MyApp() {
  return (
    <div>
      {/* Your app content */}
      
      <ChatWidget
        apiBaseUrl="https://your-api.com"
        title="Support Chat"
        primaryColor="#3b82f6"
        onMessageSent={(msg) => console.log('Sent:', msg)}
      />
    </div>
  );
}
```

## 📞 Ready for Your API

Just replace `YOUR_API_URL_HERE` with your actual chat API endpoint and you're ready to go! 

The widget handles:
- ✅ Session management
- ✅ Message sending/receiving  
- ✅ Error handling and retries
- ✅ Loading states and animations
- ✅ Mobile responsive design