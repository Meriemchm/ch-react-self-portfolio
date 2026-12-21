import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiX } from "react-icons/fi";
import rebot from "../../assets/Icons/rebot.webp";
import rebot_img from "../../assets/Icons/rebot.svg";
import Waiting from "../../assets/Icons/Waiting.gif";

const ChatWindow = ({ onClose }) => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: `👋 Hello! I'm Meriem Chami's AI assistant. I'm here to provide information about her projects, skills, and background. Feel free to ask me any questions!`,
    },
  ]);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  // Move the focus into the chat. On touch screens it goes to the panel, not
  // the field, so the on-screen keyboard does not cover the greeting.
  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    (touch ? panelRef : inputRef).current?.focus({ preventScroll: true });
  }, []);

  // Keep the latest message in view.
  useEffect(() => {
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const question = input.trim();
    if (!question || isLoading) return;

    setInput("");
    setIsLoading(true);
    // The last message is a temporary "typing" one, replaced by the answer.
    setMessages((prev) => [
      ...prev,
      { from: "user", text: question },
      { from: "bot", text: <img src={Waiting} alt="Typing…" className="h-4 w-8" /> },
    ]);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error(`Chat service responded with ${res.status}`);

      const data = await res.json();
      setMessages((prev) => [...prev.slice(0, -1), { from: "bot", text: data.answer }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { from: "bot", text: "An error occurred. Please try again later." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-labelledby="chat-title"
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="flex h-[min(30rem,calc(100svh-6.5rem))] w-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-lift focus:outline-none md:h-[min(35rem,calc(100svh-8rem))] md:w-96"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ink/10 py-2 pl-4 pr-2">
        <div className="flex items-center gap-2">
          <img src={rebot} alt="" className="h-10 w-10" />
          <h2 id="chat-title" className="font-semibold">
            Meriem AI Assistant
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-lime focus-visible:rounded-full focus-visible:outline-offset-[-2px]"
        >
          <FiX aria-hidden="true" size={20} />
        </button>
      </div>

      {/* Messages: new ones are read out by screen readers */}
      <div
        ref={logRef}
        role="log"
        aria-label="Conversation"
        tabIndex={0}
        className="flex-1 space-y-4 overflow-y-auto overscroll-contain bg-paper p-4 focus-visible:outline-offset-[-2px]"
      >
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-2 ${msg.from === "user" ? "justify-end" : ""}`}>
            {msg.from === "bot" && <img src={rebot_img} alt="" className="m-1 h-6 w-6" />}
            <div
              className={`max-w-[75%] break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.from === "bot" ? "border border-ink/10 bg-white text-ink/80" : "bg-ink text-white"
              }`}
            >
              <span className="sr-only">{msg.from === "bot" ? "Assistant: " : "You: "}</span>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-ink/10 p-3">
        {/* 16px text on phones: iOS zooms the page into anything smaller */}
        <input
          ref={inputRef}
          type="text"
          aria-label="Your question"
          placeholder="Ask me anything..."
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-full border border-ink/50 bg-white px-4 text-base text-ink placeholder-ink/65 transition-colors focus:border-navy focus:outline-none focus:ring-4 focus:ring-sky/60 md:text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          aria-label="Send message"
          aria-disabled={isLoading || !input.trim()}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-ink transition-colors duration-300 hover:bg-ink hover:text-white focus-visible:rounded-full aria-disabled:opacity-60"
        >
          <FiArrowUp aria-hidden="true" size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
