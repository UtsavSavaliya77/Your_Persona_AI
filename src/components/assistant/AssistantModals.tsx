import type { ReactNode } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { FeelingOption } from "./assistant-page.constants";

interface AddNoteModalProps {
  noteText: string;
  onNoteChange: (value: string) => void;
  onSave: () => void;
  onClose: () => void;
}

interface InsightsModalProps {
  totalMessages: number;
  userCount: number;
  assistantCount: number;
  selectedFeeling: FeelingOption;
  onClose: () => void;
}

export function AddNoteModal({ noteText, onNoteChange, onSave, onClose }: AddNoteModalProps) {
  return (
    <ModalShell title="Add today's check-in note" onClose={onClose}>
      <Textarea
        value={noteText}
        onChange={(event) => onNoteChange(event.target.value)}
        className="min-h-32 rounded-2xl border-violet-100 bg-white"
        placeholder="Write a private note for today..."
      />
      <div className="mt-4 flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onClose} className="rounded-2xl border-violet-200 bg-white">
          Cancel
        </Button>
        <Button type="button" onClick={onSave} className="rounded-2xl bg-violet-600 hover:bg-violet-700">
          Save Note
        </Button>
      </div>
    </ModalShell>
  );
}

export function InsightsModal({
  totalMessages,
  userCount,
  assistantCount,
  selectedFeeling,
  onClose,
}: InsightsModalProps) {
  return (
    <ModalShell title="Assistant insights" onClose={onClose}>
      <div className="grid gap-3 sm:grid-cols-2">
        <MiniStat label="Total messages" value={totalMessages} />
        <MiniStat label="Your messages" value={userCount} />
        <MiniStat label="Assistant replies" value={assistantCount} />
        <MiniStat label="Current mood" value={selectedFeeling.label} />
      </div>
      <div className="mt-4 rounded-2xl bg-violet-50 p-4 text-sm leading-6 text-[#3e3f7a]">
        Common patterns: focus support, stress relief, planning help, and gentle reminders. This is local prototype data only.
      </div>
      <div className="mt-4 flex justify-end">
        <Button type="button" onClick={onClose} className="rounded-2xl bg-violet-600 hover:bg-violet-700">
          Done
        </Button>
      </div>
    </ModalShell>
  );
}

function ModalShell({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#11135a]/30 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[30px] border border-violet-100 bg-white p-5 shadow-[0_28px_80px_rgba(17,19,90,0.22)]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-bold text-[#11135a]">{title}</h2>
          <Button type="button" size="icon" variant="ghost" onClick={onClose} className="rounded-full">
            <X className="h-5 w-5" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-[#11135a]">{value}</p>
    </div>
  );
}
