"use client";

import { useMemo, useRef, useState } from "react";
import { Activity, Copy, Mic, MicOff, Pause, Play, RefreshCw, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/PageContainer";
import { AssistantBlob, MiniBadge, PageHeading, Pill, SoftCard } from "@/components/layout/PersonaUI";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/store/useUserStore";

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
};

type BrowserWindowWithSpeech = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

const initialTranscriptLines = [
  "Utsav: Aaj ka schedule simple rakhna hai.",
  "Persona: Samajh gaya. Main meetings, deep work, aur evening reset ko balance kar raha hoon.",
  "Utsav: Reminder gentle tone me bhejna.",
  "Persona: Done. Main sirf important nudges dunga, noise nahi badhaunga.",
];

const voiceShortcuts = [
  "Plan my day",
  "Capture a task",
  "Start breathing reset",
  "Summarize reminders",
  "Mood check-in",
];

function buildPersonaReply(command: string) {
  const lowerCommand = command.toLowerCase();

  if (lowerCommand.includes("plan") || lowerCommand.includes("day")) {
    return "Persona: Done Utsav, I will keep today balanced with one deep-work block, reminders, and evening reset.";
  }

  if (lowerCommand.includes("task") || lowerCommand.includes("capture")) {
    return "Persona: Task captured locally. You can refine it from the Tasks page.";
  }

  if (lowerCommand.includes("mood")) {
    return "Persona: Mood check-in started. Open Mood Tracker to save energy, stress, triggers, and note.";
  }

  if (lowerCommand.includes("reminder")) {
    return "Persona: I will keep reminders gentle and avoid unnecessary noise during quiet hours.";
  }

  return "Persona: I heard you. This frontend voice mode captured the command locally.";
}

export function VoiceModeScreen() {
  const { user } = useUserStore();
  const [isListening, setIsListening] = useState(false);
  const [copied, setCopied] = useState(false);
  const [transcriptLines, setTranscriptLines] = useState(initialTranscriptLines);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [statusMessage, setStatusMessage] = useState("Ready for browser voice input");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const name = user?.name || "Utsav";
  const transcript = useMemo(
    () => [...transcriptLines, liveTranscript ? `${name}: ${liveTranscript}` : ""].filter(Boolean).join("\n"),
    [liveTranscript, name, transcriptLines],
  );

  async function copyTranscript() {
    try {
      await navigator.clipboard.writeText(transcript);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.alert("Clipboard permission is not available in this browser.");
    }
  }

  function startListening() {
    const SpeechRecognitionConstructor =
      (window as BrowserWindowWithSpeech).SpeechRecognition ||
      (window as BrowserWindowWithSpeech).webkitSpeechRecognition;

    if (!SpeechRecognitionConstructor) {
      setStatusMessage("Speech recognition is not supported in this browser. Chrome desktop works best.");
      window.alert("Speech recognition is not supported in this browser. Try Chrome desktop.");
      return;
    }

    const recognition = new SpeechRecognitionConstructor();
    recognition.lang = user?.preferredLanguage === "Hindi" ? "hi-IN" : "en-IN";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
      setLiveTranscript("");
      setStatusMessage("Listening through browser microphone...");
    };

    recognition.onresult = (event) => {
      let interim = "";
      let finalText = "";

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (result.isFinal) {
          finalText += result[0].transcript;
        } else {
          interim += result[0].transcript;
        }
      }

      setLiveTranscript(interim || finalText);

      if (finalText.trim()) {
        const command = finalText.trim();
        const reply = buildPersonaReply(command);
        setTranscriptLines((current) => [`${name}: ${command}`, reply, ...current].slice(0, 12));
        setLiveTranscript("");
        speakText(reply.replace(/^Persona:\s*/i, ""));
      }
    };

    recognition.onerror = (event) => {
      setStatusMessage(`Voice error: ${event.error || "unknown"}`);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      setStatusMessage("Voice session ended. Tap start to speak again.");
    };

    recognitionRef.current = recognition;
    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setIsListening(false);
    setStatusMessage("Voice session paused.");
  }

  function resetSession() {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
    setIsListening(false);
    setTranscriptLines(initialTranscriptLines);
    setLiveTranscript("");
    setStatusMessage("Voice session reset locally. No audio was stored.");
  }

  function speakText(text?: string) {
    if (!window.speechSynthesis) {
      window.alert("Text-to-speech is not supported in this browser.");
      return;
    }

    const message = text || "Hi Utsav, Your Persona voice mode is ready.";
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = user?.preferredLanguage === "Hindi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <PageContainer>
      <div className="space-y-5">
        <PageHeading
          eyebrow="Voice Mode"
          title={`Speak naturally, ${name}`}
          description="A working frontend voice interface using the browser Web Speech API for speech-to-text and speech synthesis. No backend audio storage is connected."
        />

        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <SoftCard className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-pink-50 p-6 sm:p-8">
            {/* <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl" /> */}
            <div className="relative z-10 flex min-h-[560px] flex-col items-center justify-center text-center">
              <MiniBadge tone={isListening ? "green" : "violet"}>
                {isListening ? "Browser mic active" : "Ready for voice"}
              </MiniBadge>

              <button
                type="button"
                onClick={() => (isListening ? stopListening() : startListening())}
                className={cn(
                  "mt-8 flex h-40 w-40 items-center justify-center rounded-[48px] shadow-[0_24px_70px_rgba(124,58,237,0.28)] transition-all",
                  isListening
                    ? "scale-105 bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white"
                    : "bg-white text-violet-600 hover:scale-105",
                )}
                aria-label={isListening ? "Stop listening" : "Start listening"}
              >
                {isListening ? <MicOff className="h-16 w-16" /> : <Mic className="h-16 w-16" />}
              </button>

              <div className="mt-9 flex h-28 w-full max-w-2xl items-end justify-center gap-2 rounded-[28px] border border-violet-100 bg-white/70 px-5 py-5">
                {[34, 58, 42, 76, 50, 92, 62, 86, 46, 70, 38, 66, 52, 82, 44, 60, 36].map((height, index) => (
                  <span
                    key={`${height}-${index}`}
                    className={cn(
                      "w-2 rounded-full bg-violet-300 transition-all",
                      isListening && "animate-pulse bg-violet-600",
                    )}
                    style={{ height: `${isListening ? height/1.2 : Math.max(18, height / 2)}px` }}
                  />
                ))}
              </div>

              <p className="mt-7 max-w-xl text-sm leading-7 text-[#62639a]">
                {statusMessage}
              </p>
              {liveTranscript ? (
                <p className="mt-3 max-w-xl rounded-3xl border border-violet-100 bg-white px-4 py-3 text-sm font-semibold text-violet-700">
                  Live: {liveTranscript}
                </p>
              ) : null}

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button
                  type="button"
                  onClick={startListening}
                  className="rounded-2xl bg-violet-600 hover:bg-violet-700"
                  disabled={isListening}
                >
                  <Play className="mr-2 h-4 w-4" />
                  Start voice session
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={stopListening}
                  className="rounded-2xl border-violet-200 bg-white"
                >
                  <Pause className="mr-2 h-4 w-4" />
                  Pause
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetSession}
                  className="rounded-2xl border-violet-200 bg-white"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
              </div>
            </div>
          </SoftCard>

          <div className="space-y-5">
            <SoftCard>
              <div className="flex items-start gap-4">
                <AssistantBlob className="h-16 w-16 text-3xl" />
                <div>
                  <h2 className="font-serif text-2xl font-bold">Voice preferences</h2>
                  <p className="mt-1 text-sm leading-6 text-[#62639a]">
                    Current voice: {user?.voicePreference || "Calm Male Voice"}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  ["Language", user?.preferredLanguage || "Hinglish"],
                  ["Tone", user?.assistantTone || "Friendly & Warm"],
                  ["Wake word", "Hey Persona"],
                  ["Storage", "No audio saved"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-3xl border border-violet-100 bg-violet-50/10 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">{label}</p>
                    <p className="mt-1 font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </SoftCard>

            <SoftCard>
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-bold">Live transcript</h2>
                <Button type="button" variant="outline" onClick={copyTranscript} className="rounded-2xl border-violet-200">
                  <Copy className="mr-2 h-4 w-4" />
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
              <div className="mt-5 space-y-3">
                {[...transcriptLines, liveTranscript ? `${name}: ${liveTranscript}` : ""].filter(Boolean).map((line, index) => (
                  <div key={`${line}-${index}`} className="rounded-3xl border border-violet-100 bg-white px-4 py-3 text-sm leading-6">
                    <span className="font-semibold text-violet-700">{index + 1}.</span> {line}
                  </div>
                ))}
              </div>
            </SoftCard>

            <SoftCard>
              <div className="flex items-center gap-3">
                <Volume2 className="h-5 w-5 text-violet-600" />
                <h2 className="font-serif text-2xl font-bold">Quick voice actions</h2>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {voiceShortcuts.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      const reply = buildPersonaReply(item);
                      setTranscriptLines((current) => [`${name}: ${item}`, reply, ...current].slice(0, 12));
                      speakText(reply.replace(/^Persona:\s*/i, ""));
                    }}
                  >
                    <Pill active={index === 0}>{item}</Pill>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-3xl bg-emerald-50 p-4 text-sm text-emerald-700">
                <Activity className="h-5 w-5" />
                Local voice actions respond instantly in the browser
              </div>
            </SoftCard>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

export default VoiceModeScreen;
