// Context lets ANY component read shared data without passing props through every level.
// Here it shares one thing: is "Teaching mode" switched on?
import { createContext, useContext, useEffect, useState } from 'react';

const TeachingContext = createContext({ teaching: true, setTeaching: () => {} });

export function TeachingProvider({ children }) {
  const [teaching, setTeaching] = useState(() => {
    try {
      return localStorage.getItem('teaching') !== 'off'; // ON by default
    } catch {
      return true;
    }
  });

  // Effect: remember the choice for next time
  useEffect(() => {
    try {
      localStorage.setItem('teaching', teaching ? 'on' : 'off');
    } catch {}
  }, [teaching]);

  return <TeachingContext.Provider value={{ teaching, setTeaching }}>{children}</TeachingContext.Provider>;
}

// A custom hook: a small function that starts with "use" and reuses logic
export function useTeaching() {
  return useContext(TeachingContext);
}
