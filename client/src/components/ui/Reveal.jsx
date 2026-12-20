import { useEffect, useRef } from "react";

// Animates its content in once it scrolls into view. Visibility is driven by
// CSS (.reveal / .is-visible) and only applies when <html> has .reveal-ready,
// which main.jsx sets when reduced motion is off.
// variant "up" (default) fades and rises; "doc" flies up rotated and settles.
const Reveal = ({ as: Tag = "div", delay = 0, variant = "up", className = "", style, children, ...props }) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-visible");
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${variant === "doc" ? "reveal-doc" : ""} ${className}`}
      style={{ ...(delay ? { "--reveal-delay": `${delay}ms` } : null), ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
