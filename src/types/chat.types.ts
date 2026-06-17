export type ChatMessageId = string;

export type ChatRole = "user" | "assistant";

export type ChatMessageStatus = "sending" | "sent" | "failed";

export interface ChatMessage {
  id: ChatMessageId;
  role: ChatRole;
  content: string;
  createdAt: string;
  status: ChatMessageStatus;
}

export interface SuggestedPrompt {
  id: string;
  label: string;
  prompt: string;
}

export interface AssistantReplyRule {
  id: string;
  keywords: string[];
  reply: string;
}

export interface SendMockMessageInput {
  content: string;
}

export interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
}

export interface ChatInputState {
  value: string;
  disabled: boolean;
}