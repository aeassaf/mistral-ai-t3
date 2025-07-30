import { ChatInput } from "~/app/chat/_components/ChatInput";

export default function ChatLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={
        "flex flex-col h-[100vh] w-[100%] overflow-hidden justify-between items-center px-16 pt-16 pb-8"
      }
    >
      {children}
      <ChatInput />
    </div>
  );
}
