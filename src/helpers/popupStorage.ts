// utils/popupStorage.ts

const LOCAL_STORAGE_KEY = 'hidden_popups';

export const getHiddenPopups = (): number[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Error reading hidden popups from storage:', err);
    return [];
  }
};

export const addHiddenPopup = (id: number): void => {
  try {
    const hidden = getHiddenPopups();
    if (!hidden.includes(id)) {
      const updated = [...hidden, id];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    }
  } catch (err) {
    console.error('Error saving hidden popup:', err);
  }
};

export const isPopupHidden = (id: number): boolean => {
  return getHiddenPopups().includes(id);
};
