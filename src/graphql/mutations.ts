import { gql } from '@apollo/client';

// Mutation to create a new chat
export const CREATE_CHAT = gql`
  mutation CreateChat($title: String!, $userId: uuid!) {
    insert_chats_one(object: { title: $title, user_id: $userId }) {
      id
      title
      user_id
      created_at
      updated_at
    }
  }
`;

// Mutation to update a chat
export const UPDATE_CHAT = gql`
  mutation UpdateChat($id: uuid!, $title: String!) {
    update_chats_by_pk(
      pk_columns: { id: $id }
      _set: { title: $title, updated_at: "now()" }
    ) {
      id
      title
      updated_at
    }
  }
`;

// Mutation to delete a chat
export const DELETE_CHAT = gql`
  mutation DeleteChat($id: uuid!) {
    delete_chats_by_pk(id: $id) {
      id
    }
  }
`;

// Mutation to insert a user message
export const INSERT_USER_MESSAGE = gql`
  mutation InsertUserMessage($chatId: uuid!, $content: String!, $userId: uuid!) {
    insert_messages_one(
      object: {
        chat_id: $chatId
        content: $content
        is_bot: false
        user_id: $userId
      }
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

// Mutation to call the Hasura Action for chatbot response
export const SEND_MESSAGE_ACTION = gql`
  mutation SendMessage($chatId: uuid!, $content: String!) {
    sendMessage(chat_id: $chatId, content: $content) {
      success
      message
      error
    }
  }
`;

// Mutation to update chat timestamp when message is sent
export const UPDATE_CHAT_TIMESTAMP = gql`
  mutation UpdateChatTimestamp($id: uuid!) {
    update_chats_by_pk(
      pk_columns: { id: $id }
      _set: { updated_at: "now()" }
    ) {
      id
      updated_at
    }
  }
`;
