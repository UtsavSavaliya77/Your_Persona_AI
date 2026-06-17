"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  getMockAssistantReply,
  mockChatMessages,
} from "@/data/mockChatMessages";
import type { ChatMessage, ChatMessageId } from "@/types/chat.types";

function getInitialMessages(): ChatMessage[] {
  return mockChatMessages.map((message) => ({ ...message })) as ChatMessage[];
}

interface ChatStore {
  messages: ChatMessage[];
  isTyping: boolean;

  sendMockMessage: (content: string) => void;
  addAssistantMessage: (content: string) => void;
  deleteMessage: (messageId: ChatMessageId) => void;
  clearChat: () => void;
  resetChat: () => void;
  setTyping: (isTyping: boolean) => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set) => ({
      messages: getInitialMessages(),
      isTyping: false,

      sendMockMessage: (content) => {
        const cleanContent = content.trim();

        if (!cleanContent) return;

        const userMessage: ChatMessage = {
          id: `msg_user_${Date.now()}`,
          role: "user",
          content: cleanContent,
          createdAt: new Date().toISOString(),
          status: "sent",
        };

        const assistantMessage: ChatMessage = {
          id: `msg_assistant_${Date.now() + 1}`,
          role: "assistant",
          content: getMockAssistantReply(cleanContent),
          createdAt: new Date().toISOString(),
          status: "sent",
        };

        set((state) => ({
          messages: [...state.messages, userMessage, assistantMessage],
          isTyping: false,
        }));
      },

      addAssistantMessage: (content) => {
        const cleanContent = content.trim();

        if (!cleanContent) return;

        const assistantMessage: ChatMessage = {
          id: `msg_assistant_${Date.now()}`,
          role: "assistant",
          content: cleanContent,
          createdAt: new Date().toISOString(),
          status: "sent",
        };

        set((state) => ({
          messages: [...state.messages, assistantMessage],
        }));
      },

      deleteMessage: (messageId) => {
        set((state) => ({
          messages: state.messages.filter((message) => message.id !== messageId),
        }));
      },

      clearChat: () => {
        set({
          messages: [],
          isTyping: false,
        });
      },

      resetChat: () => {
        set({
          messages: getInitialMessages(),
          isTyping: false,
        });
      },

      setTyping: (isTyping) => {
        set({
          isTyping,
        });
      },
    }),
    {
      name: "your-persona-chat-store",
    },
  ),
);