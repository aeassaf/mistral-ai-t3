"use client";

import { CHAT_SENDERS, useChatsContext } from "~/context/useChat";
import { AssistantMessage } from "~/app/chat/[model]/_components/AssistantMessage";
import { UserMessage } from "~/app/chat/[model]/_components/UserMessage";
import { useEffect, useRef } from "react";
import type { ChatCompletionResponse } from "@mistralai/mistralai/models/components";

interface IConversationProps {
  welcomeMessage: ChatCompletionResponse;
}

export const Conversation = (props: IConversationProps) => {
  const { welcomeMessage } = props;

  const { chats, setChats } = useChatsContext();

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView();
  }, [chats]);

  useEffect(() => {
    setChats([
      ...chats,
      {
        id: welcomeMessage.id,
        sender: CHAT_SENDERS.ASSISTANT,
        message: welcomeMessage.choices[0]?.message?.content,
      },
    ]);
  }, []);

  return (
    <div className="flex w-50 flex-col gap-8 bg-black px-[50px] md:w-150 lg:w-200 xl:w-250 2xl:w-300">
      {chats.map((chat) => (
        <div key={chat.id}>
          {chat.sender === CHAT_SENDERS.USER ? (
            <UserMessage chat={chat} />
          ) : (
            <AssistantMessage chat={chat} />
          )}
        </div>
      ))}
      <div ref={scrollRef} />
    </div>
  );
};
