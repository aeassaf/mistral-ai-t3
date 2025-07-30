interface IChat {
  id: string;
  message: string | ContentChunk[] | null | undefined;
  sender: import("./useChat").CHAT_SENDERS;
}

type TChats = Array<IChat>;

interface IChatsContext {
  chats: TChats;
  setChats: (chats: TChats) => void;
}
