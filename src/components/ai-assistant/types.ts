export type ChatRole = "user" | "assistant";

export interface ChatMessageData {
  id: string;
  role: ChatRole;
  content: string;
}

export const ASSISTANT_NAME = "Shihab";
export const ASSISTANT_TITLE = "Shihab AI Assistant";
export const ASSISTANT_AVATAR_SRC = "/images/ai-assistant.png";
export const CHAT_WINDOW_ID = "shihab-ai-assistant-chat";
export const MAX_MESSAGE_LENGTH = 2_000;
