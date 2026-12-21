import { useState, useEffect, useRef } from "react";
import rebot from "../../assets/Icons/rebot.webp";
import ChatWindow from "./ChatWindow";

// Scroll distance ignored before the bubble reacts, so it does not flicker.
const SCROLL_STEP = 12;

const ChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [welcomeVisible, setWelcomeVisible] = useState(true);
  const [welcomeOpacity, setWelcomeOpacity] = useState(1);
  const [tucked, setTucked] = useState(false);
  const buttonRef = useRef(null);
  const returnFocus = useRef(false);

  useEffect(() => {
    let hideTimer;
    const fadeOutTimer = setTimeout(() => {
      setWelcomeOpacity(0);
      hideTimer = setTimeout(() => setWelcomeVisible(false), 300);
    }, 5000);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Phones: the bubble slides away while reading down and comes back on the
  // way up, so it does not cover the content (see `max-md:` below).
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      if (Math.abs(y - last) < SCROLL_STEP) return;
      setTucked(y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Closing the chat puts the keyboard focus back on the button.
  useEffect(() => {
    if (isOpen || !returnFocus.current) return;
    returnFocus.current = false;
    buttonRef.current?.focus();
  }, [isOpen]);

  const close = () => {
    returnFocus.current = true;
    setTucked(false);
    setIsOpen(false);
  };

  if (isOpen) {
    return (
      <div className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:bottom-6 md:right-6">
        <ChatWindow onClose={close} />
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none fixed bottom-5 right-4 z-50 flex flex-col items-end gap-2 transition-transform duration-300 focus-within:!translate-y-0 md:bottom-6 md:right-6 ${
        tucked ? "max-md:translate-y-[calc(100%+2rem)]" : ""
      }`}
    >
      {welcomeVisible && (
        <p
          className="max-w-xs max-[359px]:hidden rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink shadow-soft transition-opacity duration-300 ease-out"
          style={{ opacity: welcomeOpacity }}
        >
          Need help? Click here to chat!
        </p>
      )}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="pointer-events-auto rounded-full bg-lime p-1.5 shadow-lift ring-1 ring-ink/10 transition-transform duration-300 hover:scale-105 focus-visible:rounded-full md:p-2"
        aria-label="Open chat with the AI assistant"
      >
        {/* Own GPU layer, so a new frame does not redraw the button */}
        <img src={rebot} alt="" className="h-10 w-10 [will-change:transform] md:h-16 md:w-16" />
      </button>
    </div>
  );
};

export default ChatBubble;
