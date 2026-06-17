"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { KeyboardEvent } from "react";

import { PageContainer } from "@/components/layout/PageContainer";
import { useChatStore } from "@/store/useChatStore";
import { shallow } from "zustand/shallow";
import { feelingOptions, type FeelingId, type FeelingOption } from "./assistant-page.constants";
import { transcriptFrom } from "./assistant-page.utils";
import { AssistantActionPanels } from "./AssistantActionPanels";
import { AssistantChatPanel } from "./AssistantChatPanel";
import { AssistantHeader } from "./AssistantHeader";
import { AddNoteModal, InsightsModal } from "./AssistantModals";
import { AssistantSidebar } from "./AssistantSidebar";
import { AssistantStatusStrip } from "./AssistantStatusStrip";

export function AssistantPage() {
  const messages = useChatStore((state) => state.messages);
  const isTyping = useChatStore((state) => state.isTyping);
  const sendMockMessage = useChatStore((state) => state.sendMockMessage);
  const addAssistantMessage = useChatStore((state) => state.addAssistantMessage);
  const resetChat = useChatStore((state) => state.resetChat);

  const [inputValue, setInputValue] = useState("");
  const [selectedFeeling, setSelectedFeeling] = useState<FeelingId>("okay");
  const [voiceActive, setVoiceActive] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [noteText, setNoteText] = useState("Today I feel okay, but a little overwhelmed with work.");
  const [toast, setToast] = useState("Thank you for sharing. I'm here for you. 💜");

  const selectedFeelingInfo = useMemo(
    () => feelingOptions.find((item) => item.id === selectedFeeling) ?? feelingOptions[2],
    [selectedFeeling],
  );

  const assistantCount = messages.filter((message) => message.role === "assistant").length;
  const userCount = messages.filter((message) => message.role === "user").length;

  function showToast(message: string) {
    setToast(message);
  }

  function sendMessage(content = inputValue) {
    const cleanContent = content.trim();

    if (!cleanContent) {
      showToast("Type a message first.");
      return;
    }

    sendMockMessage(cleanContent);
    setInputValue("");
    showToast("Message sent. Persona replied in mock mode.");
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  }

  function selectFeeling(feeling: FeelingOption) {
    setSelectedFeeling(feeling.id);
    sendMessage(feeling.prompt);
    showToast(`Mood updated to ${feeling.label}.`);
  }

  function toggleVoiceMode() {
    if (voiceActive) {
      setVoiceActive(false);
      sendMessage("Voice note: I need help calming down and choosing my next task.");
      showToast("Voice note converted to a mock message.");
      return;
    }

    setVoiceActive(true);
    showToast("Voice mode is listening. Tap again to stop.");
  }

  function saveNote() {
    const cleanNote = noteText.trim();

    if (!cleanNote) {
      showToast("Write a note first.");
      return;
    }

    addAssistantMessage(`Noted for today's check-in: ${cleanNote}`);
    setNoteOpen(false);
    showToast("Check-in note saved.");
  }

  async function copyTranscript() {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(transcriptFrom(messages));
        showToast("Conversation copied.");
      }
    } catch {
      showToast("Could not copy the conversation.");
    }
  }

  function resetDemoChat() {
    resetChat();
    showToast("Demo assistant chat restored.");
  }

  return (
    <PageContainer className="py-4" size="wide">
      <div className="space-y-5 text-[#11135a]">
        <AssistantHeader onCopyTranscript={copyTranscript} onResetDemo={resetDemoChat} />

        <AssistantStatusStrip selectedFeeling={selectedFeelingInfo} />

        <section className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-5">
            <AssistantChatPanel
              messages={messages}
              isTyping={isTyping}
              inputValue={inputValue}
              voiceActive={voiceActive}
              onInputChange={setInputValue}
              onInputKeyDown={handleInputKeyDown}
              onSend={() => sendMessage()}
              onPromptClick={sendMessage}
              onToggleVoice={toggleVoiceMode}
              onResetChat={resetDemoChat}
            />

            <AssistantActionPanels
              selectedFeeling={selectedFeeling}
              voiceActive={voiceActive}
              toast={toast}
              onToggleVoice={toggleVoiceMode}
              onSelectFeeling={selectFeeling}
              onQuickAction={sendMessage}
            />
          </div>

          <AssistantSidebar
            selectedFeeling={selectedFeelingInfo}
            assistantCount={assistantCount}
            userCount={userCount}
            onOpenInsights={() => setInsightsOpen(true)}
            onOpenNote={() => setNoteOpen(true)}
            onSuggestedPrompt={sendMessage}
          />
        </section>

        <p className="pb-2 text-center text-xs font-medium text-[#7778a8]">
          Your conversations are private and secure. Learn more in{" "}
          <Link href="/privacy-center" className="font-semibold text-violet-700 underline underline-offset-4">
            Privacy Center
          </Link>
          .
        </p>
      </div>

      {noteOpen ? (
        <AddNoteModal
          noteText={noteText}
          onNoteChange={setNoteText}
          onSave={saveNote}
          onClose={() => setNoteOpen(false)}
        />
      ) : null}

      {insightsOpen ? (
        <InsightsModal
          totalMessages={messages.length}
          userCount={userCount}
          assistantCount={assistantCount}
          selectedFeeling={selectedFeelingInfo}
          onClose={() => setInsightsOpen(false)}
        />
      ) : null}
    </PageContainer>
  );
}
