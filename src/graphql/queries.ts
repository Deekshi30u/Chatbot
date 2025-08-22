import { gql } from '@apollo/client';

// Query to get all chats for a user
export const GET_CHATS = gql`
  query GetChats {
    chats(order_by: { updated_at: desc }) {
      id
      title
      user_id
      created_at
      updated_at
    }
  }
`;

// Query to get messages for a specific chat
export const GET_MESSAGES = gql`
  query GetMessages($chatId: uuid!) {
    messages(
      where: { chat_id: { _eq: $chatId } }
      order_by: { created_at: asc }
    ) {
      id
      chat_id
      content
      is_bot
      user_id
      created_at
    }
  }
`;

// Query to get a specific chat
export const GET_CHAT = gql`
  query GetChat($id: uuid!) {
    chats_by_pk(id: $id) {
      id
      title
      user_id
      created_at
      updated_at
    }
  }
`;

// Subscription for real-time message updates
export const MESSAGE_SUBSCRIPTION = gql`
  subscription OnMessageAdded($chatId: uuid!) {
    messages(
      where: { chat_id: { _eq: $chatId } }
      order_by: { created_at: desc }
      limit: 1
    ) {
      id
      chat_id
      content
      is_bot
      user_id
      created_at
    }
  }
`;
