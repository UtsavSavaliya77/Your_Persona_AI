import { Button } from "@/components/ui/button";

interface AssistantHeaderProps {
  onCopyTranscript: () => void;
  onResetDemo: () => void;
}

export function AssistantHeader({ onCopyTranscript, onResetDemo }: AssistantHeaderProps) {
  return (
    <section className="flex flex-col gap-4 pt-1 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight md:text-3xl">
          Hey Utsav! <span className="font-sans">👋</span>
        </h1>
        <p className="mt-2 text-sm font-medium text-[#62639a]">
          I&apos;m here to listen, support, and help you plan a life that feels aligned and peaceful.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCopyTranscript}
          className="h-10 rounded-2xl border-violet-200 bg-white px-4 text-violet-700 hover:bg-violet-50"
        >
          Copy Chat
        </Button>
        <Button
          type="button"
          onClick={onResetDemo}
          className="h-10 rounded-2xl bg-violet-600 px-4 hover:bg-violet-700"
        >
          Reset Demo
        </Button>
      </div>
    </section>
  );
}
