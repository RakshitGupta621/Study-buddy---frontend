import React, {
  useState,
  useMemo,
  useCallback,
  ChangeEvent,
  KeyboardEvent,
} from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { ChatInterfaceProps } from './Chat.types';
import { Message } from './Chat.types';

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  documentId,
  onSendMessage,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setInput(e.target.value);
    },
    []
  );

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const userMessage: Message = { role: 'user', content: trimmed };
      setMessages((prev) => [...prev, userMessage]);
      setLoading(true);

      try {
        const response = await onSendMessage(documentId, trimmed);
        const aiMessage: Message = {
          role: 'assistant',
          content: response.answer,
        };
        setMessages((prev) => [...prev, aiMessage]);
      } catch (error) {
        console.error('Chat error:', error);
        const errorMessage: Message = {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setLoading(false);
      }
    },
    [documentId, onSendMessage]
  );

  const handleSend = useCallback(() => {
    if (!input.trim()) return;
    const currentInput = input;
    setInput('');
    void sendMessage(currentInput);
  }, [input, sendMessage]);

  const handleKeyPress = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const renderedMessages = useMemo(() => {
    if (messages.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          <p>Ask me anything about your document!</p>
          <p className="text-sm mt-2">Example: "What are the main concepts?"</p>
        </div>
      );
    }

    return messages.map((message, index) => {
      const isUser = message.role === 'user';
      return (
        <div
          key={index}
          className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[80%] px-4 py-2 rounded-lg ${
              isUser ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-800'
            }`}
          >
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
        </div>
      );
    });
  }, [messages]);

  const typingIndicator = useMemo(() => {
    if (!loading) return null;

    return (
      <div className="flex justify-start">
        <div className="bg-gray-100 px-4 py-2 rounded-lg">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
          </div>
        </div>
      </div>
    );
  }, [loading]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <MessageCircle className="h-6 w-6 text-green-500" />
        <h2 className="text-xl font-semibold text-gray-800">
          Chat with Document
        </h2>
      </div>

      <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
        {renderedMessages}
        {typingIndicator}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          placeholder="Ask a question..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          <Send className="h-4 w-4" />
          Send
        </button>
      </div>
    </div>
  );
};

export default React.memo(ChatInterface);