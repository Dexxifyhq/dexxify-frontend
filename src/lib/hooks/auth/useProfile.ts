import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { authApi } from "@/lib/auth-api";
import type { UserProfile } from "@/lib/auth-api";
import type { Environment } from "@/lib/types/common";

export const profileKeys = {
  all: ["profile"] as const,
  detail: () => [...profileKeys.all, "detail"] as const,
};

/**
 * Fetches GET /api/v1/auth/profile.
 *
 * On first load after a page refresh the access token may not be in memory
 * yet — the first call will 401, the interceptor silently refreshes via the
 * httpOnly cookie, and TanStack Query retries automatically.
 *
 * staleTime: 5 min — profile data rarely changes mid-session.
 */
export function useProfile() {
  return useQuery({
    queryKey: profileKeys.detail(),
    queryFn: authApi.getProfile,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      // Don't retry hard auth failures — let the interceptor handle 401s
      const status = (error as { status?: number })?.status;
      if (status === 403) return false;
      return failureCount < 2;
    },
  });
}

/*
 * Live is the dashboard's default mode. The dashboard switches a test-mode
 * session to live when you enter it, unless you picked a mode yourself during
 * this visit (this browser tab): the mode toggles remember that choice here,
 * and logging out forgets it. Stored per tab, so a new visit starts live.
 */
const MODE_CHOICE_KEY = "dexxify:mode-chosen";

export function rememberModeChoice() {
  try {
    window.sessionStorage.setItem(MODE_CHOICE_KEY, "1");
  } catch {
    // Storage unavailable (private mode etc.): the default just applies again.
  }
}

export function forgetModeChoice() {
  try {
    window.sessionStorage.removeItem(MODE_CHOICE_KEY);
  } catch {
    // Nothing to forget.
  }
}

export function hasChosenMode() {
  try {
    return window.sessionStorage.getItem(MODE_CHOICE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Maps the UI Environment type to the API mode value. */
function toApiMode(env: Environment): "live" | "test" {
  return env === "live" ? "live" : "test";
}

export function useSwitchMode() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (env: Environment) => authApi.switchMode(toApiMode(env)),
    onSuccess: (_data, env) => {
      const newMode = toApiMode(env);
      // Write the confirmed mode directly into the profile cache so the
      // layout's useEffect picks it up immediately — no refetch needed.
      qc.setQueryData(profileKeys.detail(), (old: UserProfile | undefined) =>
        old ? { ...old, mode: newMode } : old,
      );
      // Reset all env-scoped queries: clears stale data immediately so
      // mounted components show their loading states, then refetches.
      // Profile and businesses are excluded — profile was updated above,
      // and the business list/name doesn't change between modes.
      qc.resetQueries({
        predicate: (q) =>
          q.queryKey[0] !== "profile" && q.queryKey[0] !== "businesses",
      });
    },
    // The switch UI shows the target mode optimistically while pending, so a
    // failure snaps it back on its own — this says why.
    onError: (e) => toast.error(e.message || "Failed to switch mode."),
  });
}

/**
 * Derived helper — returns the display shape consumed by Sidebar / Topbar.
 * Falls back gracefully while loading or if the API hasn't responded yet.
 */
export function useProfileDisplay() {
  const { data, isLoading } = useProfile();

  const name = data ? `${data.first_name} ${data.last_name}`.trim() : "";

  const initials = data
    ? `${data.first_name?.at(0) ?? ""}${data.last_name?.at(0) ?? ""}`.toUpperCase()
    : "";

  const role = data?.role ?? "";

  return {
    isLoading,
    user: {
      name,
      initials,
      role,
      email: data?.email ?? "",
      mode: data?.mode,
      businessName: data?.business_name ?? "",
      businessId: data?.id ?? "",
    },
  };
}
