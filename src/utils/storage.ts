// 저장된 값이 없거나 깨져 있으면 null 반환
export const loadStorage = <T>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key);

    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

// 저장 실패(용량 초과, 접근 차단 등)는 무시
export const saveStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
};
