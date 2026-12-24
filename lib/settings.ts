"use client";

import { useRouter } from "next/navigation";
import {
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { UAParser } from "ua-parser-js";
import type { Session } from "@/components/session-provider";
import { authClient } from "@/lib/auth-client";
import { signOut } from "@/lib/sync";

export type SessionListItem = NonNullable<
  Awaited<ReturnType<typeof authClient.listSessions>>["data"]
>[number];

export const settingsKeys = {
  session: ["auth", "session"] as const,
  sessions: ["auth", "sessions"] as const,
};

export function settingsSessionQuery(seed: Session) {
  return queryOptions({
    queryKey: settingsKeys.session,
    queryFn: async () => {
      const result = await authClient.getSession();
      if (result.error)
        throw new Error(result.error.message || "Unable to load your account");
      if (!result.data)
        throw new Error("Your session has expired. Please sign in again.");
      return result.data;
    },
    initialData: seed,
    staleTime: 30_000,
  });
}

export function settingsSessionsQuery() {
  return queryOptions({
    queryKey: settingsKeys.sessions,
    queryFn: async () => {
      const result = await authClient.listSessions();
      if (result.error)
        throw new Error(result.error.message || "Unable to load your sessions");
      if (!result.data) throw new Error("No sessions returned");
      return result.data;
    },
  });
}

export function useUpdateAccount() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (input: { name: string }) => {
      const result = await authClient.updateUser({ name: input.name.trim() });
      if (result.error)
        throw new Error(
          result.error.message || "Unable to update your profile",
        );
      return { name: input.name.trim() };
    },
    onSuccess: ({ name }) => {
      queryClient.setQueryData<Session>(
        settingsKeys.session,
        (current: Session | undefined) =>
          current ? { ...current, user: { ...current.user, name } } : current,
      );
      void queryClient.invalidateQueries({ queryKey: settingsKeys.session });
      router.refresh();
    },
  });
}

export function useRevokeSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (token: string) => {
      const result = await authClient.revokeSession({ token });
      if (result.error)
        throw new Error(result.error.message || "Unable to revoke the session");
      return token;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: settingsKeys.sessions });
    },
  });
}

export function useRevokeOtherSessions() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const result = await authClient.revokeOtherSessions();
      if (result.error)
        throw new Error(
          result.error.message || "Unable to log out other sessions",
        );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: settingsKeys.sessions });
    },
  });
}

export function useSignOut() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear();
      router.replace("/landing");
      router.refresh();
    },
  });
}

/** Better Auth requires a fresh session for session management. */
export function sessionErrorMessage(error: Error) {
  return /fresh/i.test(error.message)
    ? "Please sign in again to manage your sessions."
    : error.message;
}

export function describeDevice(userAgent: string | null | undefined) {
  const parser = new UAParser(userAgent ?? "");
  const browser = parser.getBrowser();
  const os = parser.getOS();
  const type = parser.getDevice().type;
  const browserName =
    [browser.name, browser.major].filter(Boolean).join(" ") ||
    "Unknown browser";
  const kind: "desktop" | "mobile" | "tablet" =
    type === "mobile" || type === "tablet" ? type : "desktop";

  return { label: `${browserName} · ${os.name ?? "Unknown OS"}`, kind };
}
