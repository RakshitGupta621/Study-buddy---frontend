export type Role = 'user' | 'assistant';

export interface Message {
  role: Role;
  content: string;
}

export interface ChatResponse {
  answer: string;
}

export interface ChatInterfaceProps {
  documentId: string;
  onSendMessage: (documentId: string, input: string) => Promise<ChatResponse>;
}