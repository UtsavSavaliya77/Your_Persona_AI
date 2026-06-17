import type { ChatMessage } from "@/types/chat.types";

export function timeLabel(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Now";
  }

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function transcriptFrom(messages: ChatMessage[]) {
  return messages
    .map((message) => `${message.role === "assistant" ? "Assistant" : "You"}: ${message.content}`)
    .join("\n");
}
