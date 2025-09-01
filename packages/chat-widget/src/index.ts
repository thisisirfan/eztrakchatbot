export { ChatWidget } from './components/ChatWidget';
export { ChatBubble } from './components/ChatBubble';
export { ChatWindow } from './components/ChatWindow';
export { TypingIndicator } from './components/TypingIndicator';

export { useChat } from './hooks/useChat';

export { ChatAPI } from './utils/api';

export type {
  ChatMessage,
  ChatWidgetProps,
  ApiResponse,
  ChatSession,
  TypingStatus,
  FileUpload,
} from './types';

export default { ChatWidget };