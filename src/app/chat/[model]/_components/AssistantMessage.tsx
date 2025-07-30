interface IAssistantMessageProps {
  chat: IChat;
}

export const AssistantMessage = (props: IAssistantMessageProps) => {
  const { chat } = props;
  const { message } = chat;

  return (
    <div className={"flex justify-start"}>
      <p
        className={
          "max-w-[50%] rounded-sm bg-gray-300 p-[16px] break-words text-white"
        }
      >
        {message}
      </p>
    </div>
  );
};
