import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useQuery, useMutation, useSubscription } from '@apollo/client';
import { Chat, Message, ChatState } from '../types';
import { useAuth } from './AuthContext';
import { 
  GET_CHATS, 
  GET_MESSAGES, 
  CREATE_CHAT, 
  DELETE_CHAT, 
  INSERT_USER_MESSAGE, 
  SEND_MESSAGE_ACTION,
  UPDATE_CHAT_TIMESTAMP,
  MESSAGE_SUBSCRIPTION 
} from '../graphql/queries';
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

  const { user, isAuthenticated, getAccessToken } = useAuth();

  // GraphQL Queries
  const { data: chatsData, loading: chatsLoading, error: chatsError } = useQuery(GET_CHATS, {
    skip: !isAuthenticated,
    context: {
      headers: {
        'Authorization': `Bearer ${getAccessToken()}`,
      },
    },
  });

  const { data: messagesData, loading: messagesLoading } = useQuery(GET_MESSAGES, {
    variables: { chatId: state.activeChat?.id },
    skip: !state.activeChat?.id || !isAuthenticated,
    context: {
      headers: {
        'Authorization': `Bearer ${getAccessToken()}`,
      },
    },
  });

  // GraphQL Mutations
  const [createChatMutation] = useMutation(CREATE_CHAT);
  const [deleteChatMutation] = useMutation(DELETE_CHAT);
  const [insertUserMessageMutation] = useMutation(INSERT_USER_MESSAGE);
  const [sendMessageActionMutation] = useMutation(SEND_MESSAGE_ACTION);
  const [updateChatTimestampMutation] = useMutation(UPDATE_CHAT_TIMESTAMP);

  // GraphQL Subscriptions
  useSubscription(MESSAGE_SUBSCRIPTION, {
    variables: { chatId: state.activeChat?.id },
    skip: !state.activeChat?.id || !isAuthenticated,
    onData: ({ data }) => {
      if (data?.data?.messages?.[0]) {
        const newMessage = data.data.messages[0];
        dispatch({ type: 'ADD_MESSAGE', payload: newMessage });
      }
    },
    context: {
      headers: {
        'Authorization': `Bearer ${getAccessToken()}`,
      },
    },
  });

  // Update chats when data changes
  useEffect(() => {
    if (chatsData?.chats) {
      dispatch({ type: 'LOAD_CHATS_SUCCESS', payload: chatsData.chats });
    }
  }, [chatsData]);

  // Update messages when data changes
  useEffect(() => {
    if (messagesData?.messages) {
      dispatch({ 
        type: 'SELECT_CHAT', 
        payload: { 
          chat: state.activeChat!, 
          messages: messagesData.messages 
        } 
      });
    }
  }, [messagesData, state.activeChat]);

  // Handle errors
  useEffect(() => {
    if (chatsError) {
      dispatch({ type: 'LOAD_CHATS_ERROR', payload: chatsError.message });
    }
  }, [chatsError]);

  const createChat = async (title: string) => {
    if (!user) return;

    try {
      const { data } = await createChatMutation({
        variables: { title, userId: user.id },
        context: {
          headers: {
            'Authorization': `Bearer ${getAccessToken()}`,
          },
        },
      });

      if (data?.insert_chats_one) {
        dispatch({ type: 'CREATE_CHAT', payload: data.insert_chats_one });
      }
    } catch (error) {
      console.error('Failed to create chat:', error);
    }
  };

  const selectChat = async (chat: Chat) => {
    dispatch({ 
      type: 'SELECT_CHAT', 
      payload: { chat, messages: [] } 
    });
  };

  const sendMessage = async (content: string) => {
    if (!state.activeChat || !user) return;

    try {
      // Insert user message
      const { data: userMessageData } = await insertUserMessageMutation({
        variables: { 
          chatId: state.activeChat.id, 
          content, 
          userId: user.id 
        },
        context: {
          headers: {
            'Authorization': `Bearer ${getAccessToken()}`,
          },
        },
      });

      if (userMessageData?.insert_messages_one) {
        dispatch({ type: 'ADD_MESSAGE', payload: userMessageData.insert_messages_one });
      }

      // Update chat timestamp
      await updateChatTimestampMutation({
        variables: { id: state.activeChat.id },
        context: {
          headers: {
            'Authorization': `Bearer ${getAccessToken()}`,
          },
        },
      });

      // Call Hasura Action to trigger chatbot
      const { data: actionData } = await sendMessageActionMutation({
        variables: { 
          chatId: state.activeChat.id, 
          content 
        },
        context: {
          headers: {
            'Authorization': `Bearer ${getAccessToken()}`,
          },
        },
      });

      if (actionData?.sendMessage?.success) {
        console.log('Message sent to chatbot successfully');
      } else {
        console.error('Failed to send message to chatbot:', actionData?.sendMessage?.error);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const deleteChat = async (chatId: string) => {
    try {
      await deleteChatMutation({
        variables: { id: chatId },
        context: {
          headers: {
            'Authorization': `Bearer ${getAccessToken()}`,
          },
        },
      });
      
      dispatch({ type: 'DELETE_CHAT', payload: chatId });
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };

  return (
    <ChatContext.Provider value={{ 
      ...state, 
      isLoading: chatsLoading || messagesLoading,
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