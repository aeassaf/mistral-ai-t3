import { MISTRAL_MODELS } from "./model.constants";
import { notFound } from "next/navigation";
import { Conversation } from "~/app/chat/[model]/_components/Conversation";
import { createCaller } from "~/server/api/root";
import { createContext } from "~/app/api/trpc/[trpc]/route";
interface TChatMessagesProps {
  params: Promise<{
    model: (typeof MISTRAL_MODELS)[number];
  }>;
}

export default async function ChatMessages({ params }: TChatMessagesProps) {
  const { model } = await params;
  const welcomeMessage = await createCaller(createContext()).mistralChat.submitChat({
    model: model,
    messages: [
      {
        role: "user",
        content: "Hello",
      },
    ],
  });
  if (!MISTRAL_MODELS.includes(model)) {
    notFound();
  }
  return (
    <div className={"flex flex-col overflow-y-auto bg-black pb-8"}>
      <h1 className={"fixed self-start text-white"}>
        {model.split("-").join(" ").toUpperCase()}{" "}
      </h1>
      <div className={"px-24"}>
        <Conversation welcomeMessage={welcomeMessage}/>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [
    { model: "mistral-small" },
    { model: "mistral-medium" },
    { model: "mistral-large" },
  ];
}
