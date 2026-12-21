import { useEffect, useRef, useState } from "react";

// Animates its content in once it scrolls into view. Visibility is driven by
// CSS (.reveal / .is-visible) and only applies when <html> has .reveal-ready,
// which main.jsx sets when reduced motion is off. The visible state lives in
// React state, not in a class added by hand, so a re-render (or a hot
// reload) can never strip it and hide the content again.
// variant "up" (default) fades and rises; "doc" flies up rotated and settles.
const Reveal = ({ as: Tag = "div", delay = 0, variant = "up", className = "", style, children, ...props }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Threshold 0: a tall block must not wait for a share of its height.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${variant === "doc" ? "reveal-doc" : ""} ${visible ? "is-visible" : ""} ${className}`}
      style={{ ...(delay ? { "--reveal-delay": `${delay}ms` } : null), ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
