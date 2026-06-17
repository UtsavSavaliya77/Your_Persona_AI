"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark" | "system";

type ActiveModal =
  | null
  | "add-task"
  | "edit-task"
  | "add-reminder"
  | "edit-reminder"
  | "edit-memory"
  | "snooze-reminder"
  | "mock-connect"
  | "privacy-export"
  | "privacy-delete";

interface UIStore {
  sidebarOpen: boolean;
  theme: Theme;
  activeModal: ActiveModal;
  commandMenuOpen: boolean;
  mobileNavOpen: boolean;

  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;

  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;

  openModal: (modal: Exclude<ActiveModal, null>) => void;
  closeModal: () => void;

  openCommandMenu: () => void;
  closeCommandMenu: () => void;
  toggleCommandMenu: () => void;

  openMobileNav: () => void;
  closeMobileNav: () => void;
  toggleMobileNav: () => void;

  resetUI: () => void;
}

const initialState = {
  sidebarOpen: true,
  theme: "light" as Theme,
  activeModal: null,
  commandMenuOpen: false,
  mobileNavOpen: false,
};

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      ...initialState,

      openSidebar: () => {
        set({
          sidebarOpen: true,
        });
      },

      closeSidebar: () => {
        set({
          sidebarOpen: false,
        });
      },

      toggleSidebar: () => {
        set((state) => ({
          sidebarOpen: !state.sidebarOpen,
        }));
      },

      setTheme: (theme) => {
        set({
          theme,
        });
      },

      toggleTheme: () => {
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        }));
      },

      openModal: (modal) => {
        set({
          activeModal: modal,
        });
      },

      closeModal: () => {
        set({
          activeModal: null,
        });
      },

      openCommandMenu: () => {
        set({
          commandMenuOpen: true,
        });
      },

      closeCommandMenu: () => {
        set({
          commandMenuOpen: false,
        });
      },

      toggleCommandMenu: () => {
        set((state) => ({
          commandMenuOpen: !state.commandMenuOpen,
        }));
      },

      openMobileNav: () => {
        set({
          mobileNavOpen: true,
        });
      },

      closeMobileNav: () => {
        set({
          mobileNavOpen: false,
        });
      },

      toggleMobileNav: () => {
        set((state) => ({
          mobileNavOpen: !state.mobileNavOpen,
        }));
      },

      resetUI: () => {
        set(initialState);
      },
    }),
    {
      name: "your-persona-ui-store",
    },
  ),
);