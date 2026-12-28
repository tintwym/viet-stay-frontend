const KEY = "anviet-plan-inquiry";

export function savePlanInquiry(planId: string, notes: string) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ planId, notes }));
  } catch {
    /* storage unavailable */
  }
}

export function readPlanInquiry(planId: string): string {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return "";
    const parsed = JSON.parse(raw) as { planId?: string; notes?: string };
    return parsed.planId === planId ? (parsed.notes ?? "") : "";
  } catch {
    return "";
  }
}

export function clearPlanInquiry() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* storage unavailable */
  }
}
