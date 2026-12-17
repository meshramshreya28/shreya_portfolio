'use client';

import React, { createContext, useContext, useState } from 'react';

interface PreloaderContextType {
  isPreloaderActive: boolean;
  isHeroReady: boolean;
  completePreloader: () => void;
}

const PreloaderContext = createContext<PreloaderContextType>({
  isPreloaderActive: true,
  isHeroReady: false,
  completePreloader: () => {},
});

export function PreloaderProvider({ children }: { children: React.ReactNode }) {
  const [isPreloaderActive, setIsPreloaderActive] = useState(true);
  const [isHeroReady, setIsHeroReady] = useState(false);

  const completePreloader = () => {
    setIsPreloaderActive(false);
    setIsHeroReady(true);
  };

  return (
    <PreloaderContext.Provider
      value={{
        isPreloaderActive,
        isHeroReady,
        completePreloader,
      }}
    >
      {children}
    </PreloaderContext.Provider>
  );
}

export const usePreloader = () => useContext(PreloaderContext);
