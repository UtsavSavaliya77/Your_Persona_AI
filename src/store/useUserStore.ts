"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { mockUser } from "@/data/mockUser";
import type {
  SignupFormValues,
  UserProfile,
  UserUpdateInput,
} from "@/types/user.types";

function getInitialUser(): UserProfile {
  return {
    ...mockUser,
    quietHours: { ...mockUser.quietHours },
    onboarding: {
      ...mockUser.onboarding,
      completedDays: [...mockUser.onboarding.completedDays],
    },
    privacy: { ...mockUser.privacy },
  } as UserProfile;
}

interface UserStore {
  user: UserProfile | null;
  isLoggedIn: boolean;

  loginMock: (email?: string) => void;
  signupMock: (values: SignupFormValues) => void;
  updateProfile: (updates: UserUpdateInput) => void;
  completeOnboarding: () => void;
  logoutMock: () => void;
  resetUser: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,

      loginMock: (email) => {
        const demoUser = getInitialUser();

        set({
          user: {
            ...demoUser,
            email: email?.trim() || demoUser.email,
            updatedAt: new Date().toISOString(),
          },
          isLoggedIn: true,
        });
      },

      signupMock: (values) => {
        const demoUser = getInitialUser();

        set({
          user: {
            ...demoUser,
            ...values,
            id: `user_${Date.now()}`,
            onboarding: {
              completed: false,
              currentDay: 1,
              completedDays: [],
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          isLoggedIn: true,
        });
      },

      updateProfile: (updates) => {
        const currentUser = get().user ?? getInitialUser();

        set({
          user: {
            ...currentUser,
            ...updates,
            quietHours: updates.quietHours
              ? { ...currentUser.quietHours, ...updates.quietHours }
              : currentUser.quietHours,
            privacy: updates.privacy
              ? { ...currentUser.privacy, ...updates.privacy }
              : currentUser.privacy,
            updatedAt: new Date().toISOString(),
          },
          isLoggedIn: true,
        });
      },

      completeOnboarding: () => {
        const currentUser = get().user ?? getInitialUser();

        set({
          user: {
            ...currentUser,
            onboarding: {
              completed: true,
              currentDay: 4,
              completedDays: [1, 2, 3, 4],
            },
            updatedAt: new Date().toISOString(),
          },
          isLoggedIn: true,
        });
      },

      logoutMock: () => {
        set({
          user: null,
          isLoggedIn: false,
        });
      },

      resetUser: () => {
        set({
          user: getInitialUser(),
          isLoggedIn: true,
        });
      },
    }),
    {
      name: "your-persona-user-store",
    },
  ),
);