"use client";

import React, { type ChangeEvent, useEffect, useState } from "react";

import { Textarea } from "~/components/ui/textarea";
import { Button } from "~/components/ui/button";
import { CHAT_SENDERS, useChatsContext } from "~/context/useChat";
import { api } from "~/trpc/react";
import { useRouter } from "next/router";
import { usePathname } from "next/navigation";
import { namesToFunctions } from "~/server/utils/mistral.utils";

export const ChatInput = ({
  className,
  ...restOfProps
}: React.ComponentProps<"textarea">) => {
  const [message, setMessage] = useState<string>("");
  const [isSendMessageButtonDisabled, setIsSendMessageButtonDisabled] =
    useState<boolean>(true);

  const pathname = usePathname();

  const splitPath = pathname.split("/");
  const mistralModel = splitPath[splitPath.length - 1];

  const sendChatApi = api.mistralChat.submitChat.useMutation({
    onSuccess: (response) => {
      if (response?.choices?.[0]?.message?.toolCalls?.[0]) {
        const toolCall = response.choices[0].message.toolCalls[0];
        const functionName = toolCall.function.name;
        const functionParams = JSON.parse(toolCall.function?.arguments) as {
          transactionId: string;
        };
        const result = namesToFunctions[functionName](
          functionParams.transactionId,
        );
        sendChatApi.mutate({
          model: mistralModel!,
          messages: [{ role: CHAT_SENDERS.TOOL, content: result }],
        });
      } else {
        setChats([
          ...chats,
          {
            id: response.id,
            message: response?.choices[0]?.message?.content,
            sender: CHAT_SENDERS.ASSISTANT,
          },
        ]);
      }
    },
  });

  const { chats, setChats } = useChatsContext();

  const onChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const onSend = () => {
    setChats([
      ...chats,
      { message, sender: CHAT_SENDERS.USER, id: Date.now().toString() },
    ]);

    setMessage("");
    sendChatApi.mutate({
      model: mistralModel!,
      messages: [{ role: CHAT_SENDERS.USER, content: message }],
    });
  };

  useEffect(() => {
    setIsSendMessageButtonDisabled(!message.length);
  }, [message]);

  return (
    <div className={"sticky flex w-[100%] justify-center rounded-sm py-[10px]"}>
      <div
        className={
          "flex w-50 flex-col items-center gap-4 px-[50px] md:w-150 lg:w-200 xl:w-250 2xl:w-300"
        }
      >
        <Textarea
          className={`max-h-50 min-h-10 bg-gray-950 text-white ${className}`}
          onChange={onChange}
          value={message}
          {...restOfProps}
        />
        <Button
          disabled={isSendMessageButtonDisabled}
          className={"w-30 self-end bg-white text-black hover:text-white"}
          onClick={onSend}
        >
          Send
        </Button>
      </div>
    </div>
  );
};
