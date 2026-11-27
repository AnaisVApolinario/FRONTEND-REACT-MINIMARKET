export const setSessionItem = (key: string, value: string): void => {
  sessionStorage.setItem(key, value);
};

export const getSessionItem = (key: string): string | null => {
  return sessionStorage.getItem(key);
};

export const clearSession = (): void => {
  sessionStorage.clear();
};