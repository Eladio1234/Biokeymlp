'use client';

import { useState, useEffect } from 'react';

export function useDeviceDetection() {
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const checkDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as unknown as { opera?: string }).opera || '';
      
      // Detección por User-Agent para celulares y tablets
      const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Kindle|Silk|Mobile/i;
      const isMobileUA = mobileRegex.test(userAgent);

      // Detección por puntero táctil principal y pantalla pequeña
      const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const hasTouchPoints = navigator.maxTouchPoints > 1;
      const isNarrowScreen = window.innerWidth < 1024;

      // Un dispositivo sin teclado físico típico
      const isTouchOnlyDevice = (hasCoarsePointer || hasTouchPoints) && isNarrowScreen;

      setIsMobileOrTablet(isMobileUA || isTouchOnlyDevice);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return { isMobileOrTablet, isClient };
}
