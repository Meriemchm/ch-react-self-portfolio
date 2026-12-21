import { useEffect, useState } from "react";

// True while the element is on screen. Used to stop looping animations that
// nobody can see, so they do not slow down scrolling.
const useOnScreen = (ref) => {
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) =>
      setOnScreen(entries[entries.length - 1].isIntersecting)
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return onScreen;
};

export default useOnScreen;
