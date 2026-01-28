const STORAGE_KEY = "form-workflow-draft";

export function saveDraft<T extends Record<string, unknown>>(data: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadDraft<
  T extends Record<string, unknown>,
>(): Partial<T> | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as Partial<T>;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export function clearDraft() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
