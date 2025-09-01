import { v4 as uuidv4 } from 'uuid';
import { ChatMessage, ApiResponse, FileUpload } from '../types';

export class ChatAPI {
  private baseUrl: string;
  private apiKey?: string;
  private sessionId: string;
  private retryCount: number = 3;
  private retryDelay: number = 1000;

  constructor(baseUrl: string, apiKey?: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.apiKey = apiKey;
    this.sessionId = uuidv4();
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    const requestOptions: RequestInit = {
      ...options,
      headers,
    };

    let lastError: Error;

    for (let attempt = 0; attempt < this.retryCount; attempt++) {
      try {
        const response = await fetch(url, requestOptions);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
      } catch (error) {
        lastError = error as Error;
        
        if (attempt < this.retryCount - 1) {
          await new Promise(resolve => 
            setTimeout(resolve, this.retryDelay * Math.pow(2, attempt))
          );
        }
      }
    }

    throw lastError!;
  }

  async initializeSession(): Promise<ApiResponse> {
    try {
      const response = await this.makeRequest<ApiResponse>('/chat/init', {
        method: 'POST',
        body: JSON.stringify({
          sessionId: this.sessionId,
          timestamp: new Date().toISOString(),
        }),
      });

      return response;
    } catch (error) {
      return {
        success: false,
        error: `Failed to initialize session: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  async sendMessage(message: ChatMessage): Promise<ApiResponse> {
    try {
      const response = await this.makeRequest<ApiResponse>('/chat/message', {
        method: 'POST',
        body: JSON.stringify({
          sessionId: this.sessionId,
          message: {
            id: message.id,
            content: message.content,
            sender: message.sender,
            timestamp: message.timestamp.toISOString(),
            type: message.type || 'text',
          },
        }),
      });

      return response;
    } catch (error) {
      return {
        success: false,
        error: `Failed to send message: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  async uploadFile(file: File): Promise<FileUpload> {
    const fileUpload: FileUpload = {
      file,
      progress: 0,
      status: 'uploading',
    };

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('sessionId', this.sessionId);

      const headers: HeadersInit = {};
      if (this.apiKey) {
        headers['Authorization'] = `Bearer ${this.apiKey}`;
      }

      const response = await fetch(`${this.baseUrl}/chat/upload`, {
        method: 'POST',
        headers,
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const data = await response.json();
      
      return {
        ...fileUpload,
        status: 'completed',
        progress: 100,
        url: data.url,
      };
    } catch (error) {
      return {
        ...fileUpload,
        status: 'error',
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  async getMessageHistory(limit: number = 50): Promise<ApiResponse> {
    try {
      const response = await this.makeRequest<ApiResponse>(
        `/chat/history?sessionId=${this.sessionId}&limit=${limit}`
      );

      return response;
    } catch (error) {
      return {
        success: false,
        error: `Failed to get message history: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  async endSession(): Promise<ApiResponse> {
    try {
      const response = await this.makeRequest<ApiResponse>('/chat/end', {
        method: 'POST',
        body: JSON.stringify({
          sessionId: this.sessionId,
          timestamp: new Date().toISOString(),
        }),
      });

      return response;
    } catch (error) {
      return {
        success: false,
        error: `Failed to end session: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  getSessionId(): string {
    return this.sessionId;
  }

  updateApiKey(apiKey: string): void {
    this.apiKey = apiKey;
  }
}