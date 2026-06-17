"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { mockMemories } from "@/data/mockMemories";
import type {
  CreateMemoryInput,
  Memory,
  MemoryFilterState,
  MemoryId,
  UpdateMemoryInput,
} from "@/types/memory.types";

function getInitialMemories(): Memory[] {
  return mockMemories.map((memory) => ({ ...memory })) as Memory[];
}

const defaultFilters: MemoryFilterState = {
  type: "all",
  enabled: "all",
  sensitive: "all",
};

interface MemoryStore {
  memories: Memory[];
  filters: MemoryFilterState;

  addMemory: (input: CreateMemoryInput) => void;
  editMemory: (memoryId: MemoryId, updates: UpdateMemoryInput) => void;
  deleteMemory: (memoryId: MemoryId) => void;
  toggleMemoryEnabled: (memoryId: MemoryId) => void;
  setFilters: (filters: Partial<MemoryFilterState>) => void;
  resetFilters: () => void;
  resetMemories: () => void;
}

export const useMemoryStore = create<MemoryStore>()(
  persist(
    (set, get) => ({
      memories: getInitialMemories(),
      filters: defaultFilters,

      addMemory: (input) => {
        const newMemory: Memory = {
          id: `memory_${Date.now()}`,
          type: input.type,
          title: input.title,
          content: input.content,
          source: input.source,
          confidence: input.confidence ?? "medium",
          sensitive: input.sensitive ?? false,
          enabled: input.enabled ?? true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          memories: [newMemory, ...state.memories],
        }));
      },

      editMemory: (memoryId, updates) => {
        set((state) => ({
          memories: state.memories.map((memory) =>
            memory.id === memoryId
              ? {
                  ...memory,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : memory,
          ),
        }));
      },

      deleteMemory: (memoryId) => {
        set((state) => ({
          memories: state.memories.filter((memory) => memory.id !== memoryId),
        }));
      },

      toggleMemoryEnabled: (memoryId) => {
        const memory = get().memories.find((item) => item.id === memoryId);

        if (!memory) return;

        get().editMemory(memoryId, {
          enabled: !memory.enabled,
        });
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: {
            ...state.filters,
            ...filters,
          },
        }));
      },

      resetFilters: () => {
        set({
          filters: defaultFilters,
        });
      },

      resetMemories: () => {
        set({
          memories: getInitialMemories(),
        });
      },
    }),
    {
      name: "your-persona-memory-store",
    },
  ),
);