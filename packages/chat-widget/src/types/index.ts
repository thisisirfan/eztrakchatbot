export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  type?: 'text' | 'file';
  fileUrl?: string;
  fileName?: string;
}

export interface ChatWidgetProps {
  apiBaseUrl: string;
  apiKey?: string;
  position?: 'bottom-right' | 'bottom-left';
  bottom?: string;
  right?: string;
  left?: string;
  primaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  foregroundColor?: string;
  borderRadius?: string;
  title?: string;
  subtitle?: string;
  placeholder?: string;
  initialMessage?: string;
  className?: string;
  style?: React.CSSProperties;
  onMessageSent?: (message: ChatMessage) => void;
  onMessageReceived?: (message: ChatMessage) => void;
  onOpen?: () => void;
  onClose?: () => void;
}

export interface ApiResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: string;
}

export interface ChatSession {
  id: string;
  userId?: string;
  startTime: Date;
  lastActivity: Date;
}

export interface TypingStatus {
  isTyping: boolean;
  userId?: string;
}

export interface FileUpload {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  url?: string;
  error?: string;
}