import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface FocusModeContextValue {
  isFocusMode: boolean;
  toggleFocusMode: () => void;
}

const FocusModeContext = createContext<FocusModeContextValue | undefined>(undefined);

export function FocusModeProvider({ children }: { children: ReactNode }) {
  const [isFocusMode, setIsFocusMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('focus-mode', isFocusMode);
    return () => {
      document.body.classList.remove('focus-mode');
    };
  }, [isFocusMode]);

  const toggleFocusMode = () => {
    setIsFocusMode((prev) => !prev);
  };

  return (
    <FocusModeContext.Provider value={{ isFocusMode, toggleFocusMode }}>
      {children}
    </FocusModeContext.Provider>
  );
}

export function useFocusMode(): FocusModeContextValue {
  const context = useContext(FocusModeContext);
  if (!context) {
    throw new Error('useFocusMode deve ser usado dentro de um FocusModeProvider');
  }
  return context;
}
