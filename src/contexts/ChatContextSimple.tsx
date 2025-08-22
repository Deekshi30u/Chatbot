import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Chat, Message, ChatState } from '../types';
import { useAuth } from './AuthContextSimple';
import { v4 as uuidv4 } from 'uuid';

interface ChatContextType extends ChatState {
  createChat: (title: string) => Promise<void>;
  selectChat: (chat: Chat) => void;
  sendMessage: (content: string) => Promise<void>;
  deleteChat: (chatId: string) => Promise<void>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

type ChatAction = 
  | { type: 'LOAD_CHATS_START' }
  | { type: 'LOAD_CHATS_SUCCESS'; payload: Chat[] }
  | { type: 'LOAD_CHATS_ERROR'; payload: string }
  | { type: 'SELECT_CHAT'; payload: { chat: Chat; messages: Message[] } }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'CREATE_CHAT'; payload: Chat }
  | { type: 'DELETE_CHAT'; payload: string };

const chatReducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'LOAD_CHATS_START':
      return { ...state, isLoading: true };
    case 'LOAD_CHATS_SUCCESS':
      return { ...state, chats: action.payload, isLoading: false };
    case 'LOAD_CHATS_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'SELECT_CHAT':
      return { 
        ...state, 
        activeChat: action.payload.chat, 
        messages: action.payload.messages 
      };
    case 'ADD_MESSAGE':
      return { 
        ...state, 
        messages: [...state.messages, action.payload] 
      };
    case 'CREATE_CHAT':
      return { 
        ...state, 
        chats: [action.payload, ...state.chats] 
      };
    case 'DELETE_CHAT':
      return {
        ...state,
        chats: state.chats.filter(chat => chat.id !== action.payload),
        activeChat: state.activeChat?.id === action.payload ? null : state.activeChat,
        messages: state.activeChat?.id === action.payload ? [] : state.messages
      };
    default:
      return state;
  }
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, {
    chats: [],
    activeChat: null,
    messages: [],
    isLoading: false,
    error: null,
  });

  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      loadChats();
    }
  }, [isAuthenticated, user]);

  const loadChats = async () => {
    dispatch({ type: 'LOAD_CHATS_START' });
    
    try {
      // Mock data for development - will be replaced with GraphQL
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockChats: Chat[] = [
        {
          id: 'chat_1',
          title: 'Welcome Chat',
          userId: user!.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      
      dispatch({ type: 'LOAD_CHATS_SUCCESS', payload: mockChats });
    } catch (error) {
      dispatch({ type: 'LOAD_CHATS_ERROR', payload: 'Failed to load chats' });
    }
  };

  const createChat = async (title: string) => {
    try {
      // Mock chat creation - will be replaced with GraphQL mutation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newChat: Chat = {
        id: 'chat_' + Date.now(),
        title,
        userId: user!.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      dispatch({ type: 'CREATE_CHAT', payload: newChat });
    } catch (error) {
      console.error('Failed to create chat:', error);
    }
  };

  const selectChat = async (chat: Chat) => {
    try {
      // Mock messages for development - will be replaced with GraphQL query
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const mockMessages: Message[] = [
        {
          id: 'msg_1',
          chatId: chat.id,
          content: 'Hello! I\'m your AI assistant. How can I help you today?',
          isBot: true,
          userId: user!.id,
          createdAt: new Date().toISOString(),
        }
      ];
      
      dispatch({ type: 'SELECT_CHAT', payload: { chat, messages: mockMessages } });
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };

  const sendMessage = async (content: string) => {
    if (!state.activeChat || !user) return;

    // Add user message immediately
    const userMessage: Message = {
      id: 'msg_' + Date.now(),
      chatId: state.activeChat.id,
      content,
      isBot: false,
      userId: user.id,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });

    try {
      // In production, this will:
      // 1. Save user message via GraphQL mutation
      // 2. Call Hasura Action (sendMessage) which triggers n8n
      // 3. n8n calls OpenRouter API
      // 4. n8n saves bot response via GraphQL mutation
      // 5. Frontend receives real-time update via GraphQL subscription
      
      // For now, simulate the process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const botResponse: Message = {
        id: 'msg_' + (Date.now() + 1),
        chatId: state.activeChat.id,
        content: `I understand you said: "${content}". This is a simulated response. In production, this would come from OpenRouter via n8n workflow through Hasura Actions.`,
        isBot: true,
        userId: user.id,
        createdAt: new Date().toISOString(),
      };

      dispatch({ type: 'ADD_MESSAGE', payload: botResponse });
    } catch (error) {
      console.error('Failed to send message:', error);
      
      // Fallback response
      const fallbackResponse: Message = {
        id: 'msg_' + (Date.now() + 1),
        chatId: state.activeChat.id,
        content: 'Sorry, I\'m having trouble connecting to my AI service right now. Please try again later.',
        isBot: true,
        userId: user.id,
        createdAt: new Date().toISOString(),
      };

      dispatch({ type: 'ADD_MESSAGE', payload: fallbackResponse });
    }
  };

  const deleteChat = async (chatId: string) => {
    try {
      // Mock deletion - will be replaced with GraphQL mutation
      await new Promise(resolve => setTimeout(resolve, 300));
      dispatch({ type: 'DELETE_CHAT', payload: chatId });
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };

  return (
    <ChatContext.Provider value={{ 
      ...state, 
      createChat, 
      selectChat, 
      sendMessage,
      deleteChat 
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
