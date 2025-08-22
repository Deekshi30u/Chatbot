import React from 'react';
import { ChatSidebar } from './ChatSidebar';
import { ChatWindow } from './ChatWindow';

export const ChatApp: React.FC = () => {
  return (
    <div className="h-screen flex">
      <ChatSidebar />
      <ChatWindow />
    </div>
  );
};