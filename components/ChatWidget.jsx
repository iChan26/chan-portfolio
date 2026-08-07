// ✅ Imports
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import { IoChatbubbleEllipsesOutline, IoSend } from "react-icons/io5";
import { Typewriter } from "react-simple-typewriter";

export default function ChatWidget() {
  const [userEmail, setUserEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hey! I'm iChan, Christian's AI assistant. Whether you want to work together, have a project in mind, or just have a question, enter your Gmail below and I'll help you reach him.",
    },
  ]);

  // --- Animation Controls ---
  const [showChatButton, setShowChatButton] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  // ✅ Appear + loop dialog every 7s
  useEffect(() => {
    let loopInterval;

    // Delay the chatbot launcher for 7 seconds after page load
    const showBtnTimer = setTimeout(() => setShowChatButton(true), 7000);

    const loopDialog = () => {
      setShowDialog(true);
      setTimeout(() => setShowDialog(false), 3700); // visible duration
    };

    // Start the initial dialog with the launcher, then loop every 7 seconds
    const startTimer = setTimeout(() => {
      loopDialog();
      loopInterval = setInterval(loopDialog, 7000);
    }, 7000);

    return () => {
      clearTimeout(showBtnTimer);
      clearTimeout(startTimer);
      if (loopInterval) clearInterval(loopInterval);
    };
  }, []);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUserSentMessage, setHasUserSentMessage] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnnnybwq";

  const submitEmail = () => {
    const normalizedEmail = userEmail.trim();
    const isValidGmail = /^[^\s@]+@gmail\.com$/i.test(normalizedEmail);

    if (!isValidGmail) {
      alert("Please enter a valid Gmail address (must end with @gmail.com).");
      return;
    }

    setUserEmail(normalizedEmail);
    setEmailSubmitted(true);
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Got it! I've noted your email. 😊 Now, please type your message below and I'll make sure Christian gets it.",
        },
      ]);
      setIsTyping(false);
    }, 800);
  };

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = { sender: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setHasUserSentMessage(true);
    setIsTyping(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, message: input }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      const botReplies = [
        "Thanks! 😊 I've got your message.",
        "I've sent it to Christian, and he'll get back to you as soon as he can.",
      ];

      botReplies.forEach((line, idx) => {
        setTimeout(() => {
          setMessages((prev) => [...prev, { sender: "bot", text: line }]);
          if (idx === botReplies.length - 1) {
            setTimeout(() => setIsTyping(false), 1000);
          }
        }, idx * 2000);
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Oops! I couldn't send your message right now. Please try again in a moment." },
      ]);
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* ✨ Floating Button + Dialog */}
      <AnimatePresence>
        {showChatButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -4, 0] }}
            exit={{ opacity: 0, y: 20 }}
            transition={{
              opacity: { duration: 0.45 },
              y: { duration: 3.2, repeat: Infinity, repeatType: "loop", ease: "easeInOut" },
            }}
            className="ichan-chat-launcher fixed right-4 md:right-6 z-[9999] flex flex-col items-end gap-2.5"
          >
            {/* 💬 Repeating Slide-up Dialog with iChan Avatar (Clickable) */}
            <AnimatePresence>
              {showDialog && !isOpen && (
                <motion.div
                  onClick={() => {
                    setIsOpen(true);
                    setShowDialog(false);
                  }} // ✅ Opens chat modal
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="mb-1 flex max-w-[min(290px,calc(100vw-5.5rem))] cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-[rgba(29,29,29,0.94)] px-3.5 py-3 text-sm text-white shadow-[0_16px_45px_rgba(0,0,0,0.38)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-yellow-400/40 hover:shadow-[0_18px_50px_rgba(0,0,0,0.48)]"
                >
                  {/* 👩 iChan Avatar */}
                  <div className="relative flex-shrink-0">
                    <img
                      src="/img/chatbot-profile.gif"
                      alt="iChan"
                      className="h-10 w-10 rounded-full border border-yellow-400/40 object-cover ring-2 ring-yellow-400/10"
                    />
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#1d1d1d] bg-emerald-400" />
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <p className="truncate font-semibold leading-tight text-white">
                      Hey! 👋 Wanna reach Christian?
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/50">
                      iChan is online · Tap to chat
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 🟡 Animated Chat Button */}
            <motion.button
              type="button"
              aria-label={isOpen ? "Close chat" : "Open chat"}
              onClick={() => {
                setIsOpen(!isOpen);
                setShowDialog(false);
              }}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.94 }}
              animate={{ scale: [1, 1.025, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
              className="group relative flex h-[60px] w-[60px] items-center justify-center rounded-[20px] border border-yellow-200/50 bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500 text-black shadow-[0_12px_34px_rgba(245,158,11,0.34),0_4px_14px_rgba(0,0,0,0.28)] transition-all sm:h-16 sm:w-16 sm:rounded-[22px]"
            >
              <span className="absolute inset-[1px] rounded-[18px] bg-gradient-to-br from-white/25 via-transparent to-black/5 sm:rounded-[20px]" />
              {isOpen ? (
                <FaChevronDown className="relative z-10 h-5 w-5 text-black transition-transform duration-300 sm:h-6 sm:w-6" />
              ) : (
                <IoChatbubbleEllipsesOutline className="relative z-10 h-7 w-7 text-black transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8" />
              )}
              {!isOpen && (
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute -right-1 -top-1 z-20 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-[#1d1d1d] bg-rose-500 px-1 text-[10px] font-bold leading-none text-white shadow-lg"
                >
                  1
                </motion.span>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 💬 Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="ichan-chat-panel fixed left-3 right-3 z-[9998] flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[rgb(29_29_29)] text-sm shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:left-auto sm:right-6 sm:w-[390px] sm:rounded-[26px] md:w-[410px]"
          >
            {/* Header */}
            <div className="relative flex flex-shrink-0 items-center justify-between border-b border-white/[0.08] bg-[linear-gradient(135deg,rgba(251,191,36,0.10),rgba(29,29,29,0.96)_52%)] px-4 py-3.5 text-white sm:px-5 sm:py-4">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent" />
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex-shrink-0">
                  <img
                    src="/img/chatbot-profile.gif"
                    alt="iChan"
                    className="h-11 w-11 rounded-full border border-yellow-400/30 object-cover ring-2 ring-white/[0.06] sm:h-12 sm:w-12"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-[2.5px] border-[#1d1d1d] bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[15px] font-semibold leading-tight text-white sm:text-base">iChan</p>
                    <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-yellow-300">
                      AI
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11px] text-white/45 sm:text-xs">
                    Christian's assistant · Online now
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setIsOpen(false)}
                className="ml-3 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05] text-white/65 transition-all hover:border-white/15 hover:bg-white/10 hover:text-white"
              >
                <FaChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={chatRef}
              className="ichan-chat-scroll min-h-0 flex-1 space-y-4 overflow-x-hidden overflow-y-auto bg-[rgb(29_29_29)] px-3.5 py-4 sm:px-4 sm:py-5"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex items-end gap-2 ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <img
                      src="/img/chatbot-profile.gif"
                      alt="iChan"
                      className="mb-0.5 h-7 w-7 flex-shrink-0 rounded-full border border-white/10 object-cover"
                    />
                  )}
                  <div
                    className={`max-w-[82%] break-words px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm sm:max-w-[80%] sm:px-4 sm:py-3 sm:text-sm ${
                      msg.sender === "user"
                        ? "ml-auto rounded-[18px] rounded-br-[6px] bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500 font-medium text-[#171717] shadow-[0_6px_18px_rgba(245,158,11,0.13)]"
                        : "rounded-[18px] rounded-bl-[6px] border border-white/[0.07] bg-[#282828] text-white/85 shadow-[0_6px_18px_rgba(0,0,0,0.16)]"
                    }`}
                  >
                    {msg.sender === "bot" && idx === 0 && !hasUserSentMessage ? (
                      <Typewriter words={[msg.text]} typeSpeed={30} delaySpeed={0} cursor={false} />
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-end justify-start gap-2">
                  <img
                    src="/img/chatbot-profile.gif"
                    alt="iChan"
                    className="mb-0.5 h-7 w-7 flex-shrink-0 rounded-full border border-white/10 object-cover"
                  />
                  <div className="flex h-10 items-center gap-1.5 rounded-[18px] rounded-bl-[6px] border border-white/[0.07] bg-[#282828] px-4 shadow-[0_6px_18px_rgba(0,0,0,0.16)]">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ y: [0, -3, 0], opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.14 }}
                        className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="flex flex-shrink-0 flex-col gap-2 border-t border-white/[0.08] bg-[#1d1d1d] px-3 py-3 sm:px-4 sm:py-3.5">
              {!emailSubmitted ? (
                <div className="flex flex-col gap-2.5 rounded-2xl border border-white/[0.07] bg-[#242424] p-3 sm:p-3.5">
                  <div>
                    <label className="text-xs font-medium text-white/75">
                      Your Gmail
                    </label>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-white/35 sm:text-[11px]">
                      Enter your Gmail to start chatting with iChan.
                    </p>
                  </div>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submitEmail()}
                    placeholder="your@gmail.com"
                    autoComplete="email"
                    className="h-11 w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-3.5 text-sm text-white outline-none transition-all placeholder:text-white/25 focus:border-yellow-400/60 focus:ring-2 focus:ring-yellow-400/10"
                  />
                  <button
                    type="button"
                    onClick={submitEmail}
                    className="h-11 w-full rounded-xl bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 px-4 text-sm font-semibold text-[#151515] shadow-[0_8px_22px_rgba(245,158,11,0.16)] transition-all hover:brightness-105 active:scale-[0.99]"
                  >
                    Continue
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-[20px] border border-white/10 bg-[#262626] p-1.5 pl-3 transition-all focus-within:border-yellow-400/35 focus-within:ring-2 focus-within:ring-yellow-400/[0.06]">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder={isTyping ? "iChan is typing..." : "Type your message..."}
                    disabled={isTyping}
                    aria-label="Message"
                    className="h-9 min-w-0 flex-1 border-0 bg-transparent px-1.5 text-sm text-white outline-none placeholder:text-white/30 disabled:cursor-not-allowed disabled:opacity-45"
                  />
                  <button
                    type="button"
                    onClick={sendMessage}
                    disabled={isTyping || !input.trim()}
                    title="Send message"
                    aria-label="Send message"
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500 text-black shadow-[0_6px_16px_rgba(245,158,11,0.2)] transition-all hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
                  >
                    <IoSend className="h-[18px] w-[18px] translate-x-[1px]" />
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-shrink-0 items-center justify-center border-t border-white/[0.06] bg-[#1a1a1a] px-4 py-2 text-[10px] text-white/30 sm:text-[11px]">
              <span className="flex items-center gap-1.5">
                Powered by <span className="font-medium text-yellow-400/65 transition hover:text-yellow-300">formspree.io</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✨ Chatbot positioning + gold neon scrollbar */}
      <style>{`
        .ichan-chat-launcher {
          bottom: calc(7.25rem + env(safe-area-inset-bottom, 0px));
        }

        .ichan-chat-panel {
          bottom: calc(11.75rem + env(safe-area-inset-bottom, 0px));
          height: min(
            620px,
            calc(100dvh - 12.5rem - env(safe-area-inset-bottom, 0px))
          );
        }

        .ichan-chat-scroll {
          scrollbar-width: thin;
          scrollbar-color: #facc15 #242424;
          scrollbar-gutter: stable;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }

        .ichan-chat-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .ichan-chat-scroll::-webkit-scrollbar-track {
          background: #242424;
          border-radius: 999px;
          margin: 8px 0;
        }

        .ichan-chat-scroll::-webkit-scrollbar-thumb {
          min-height: 36px;
          border-radius: 999px;
          border: 1px solid rgba(255, 243, 170, 0.78);
          background: linear-gradient(180deg, #fff08a 0%, #facc15 45%, #f59e0b 100%);
          box-shadow:
            0 0 5px rgba(250, 204, 21, 0.95),
            0 0 10px rgba(245, 158, 11, 0.7);
        }

        .ichan-chat-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #fff7b2 0%, #fde047 45%, #f59e0b 100%);
          box-shadow:
            0 0 7px rgba(253, 224, 71, 1),
            0 0 14px rgba(245, 158, 11, 0.9);
        }

        .ichan-chat-scroll::-webkit-scrollbar-corner {
          background: transparent;
        }

        @supports not (height: 100dvh) {
          .ichan-chat-panel {
            height: min(
              620px,
              calc(100vh - 12.5rem - env(safe-area-inset-bottom, 0px))
            );
          }
        }

        @media (min-width: 768px) {
          .ichan-chat-launcher {
            bottom: 1.5rem;
          }

          .ichan-chat-panel {
            bottom: 6rem;
            height: min(640px, calc(100vh - 8rem));
          }
        }
      `}</style>
    </>
  );
}
