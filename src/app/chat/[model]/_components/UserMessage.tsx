interface IUserMessageProps {
  chat: IChat;
}

export const UserMessage = (props: IUserMessageProps) => {
  const { chat } = props;
  const { message } = chat;

  return (
    <div className={"flex justify-end "}>
      <p
        className={"max-w-[50%] p-[16px] rounded-sm bg-gray-600 break-words text-white"}
      >
        {message}
      </p>
    </div>
  );
};
