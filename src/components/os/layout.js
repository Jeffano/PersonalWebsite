import { useEffect, useState } from "react";

export const MENU_BAR_HEIGHT = 30;
export const DOCK_SPACE = 88;
export const MOBILE_BREAKPOINT = 760;

export const useViewport = () => {
  const read = () => ({ vw: window.innerWidth, vh: window.innerHeight });
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return { ...size, isMobile: size.vw <= MOBILE_BREAKPOINT };
};
