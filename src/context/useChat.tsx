'use client'

import { createContext, useContext, useState } from "react";

export enum CHAT_SENDERS {
  USER = "user",
  ASSISTANT = "assistant",
  TOOL = "tool"
}

export const ChatContext = createContext<IChatsContext>({
  chats: [],
  setChats: () => {
    return;
  },
});

export const ChatContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [chats, setChats] = useState<TChats>([]);

  return (
    <ChatContext.Provider value={{ chats, setChats }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChatsContext = () => useContext(ChatContext);
