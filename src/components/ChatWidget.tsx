import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageSquare, Bot, User } from "lucide-react";

interface Message {
  id: number;
  type: "bot" | "user";
  text: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    type: "bot",
    text: "Hello! Welcome to Nexion AI. I'm your virtual assistant. How can I help you today?",
  },
];

const quickReplies = [
  "Tell me about your services",
  "I want to see a demo",
  "How does pricing work?",
  "Talk to a human",
];

const botResponses: Record<string, string> = {
  "tell me about your services":
    "We offer AI-powered solutions for real estate agencies: intelligent chatbots, automated lead capture, smart follow-up sequences, and seamless CRM integration. Would you like to know more about any specific service?",
  "i want to see a demo":
    "Great choice! I can schedule a personalized demo for you. Our team will walk you through the platform and show you exactly how it works for your agency. Shall I connect you with our team?",
  "how does pricing work?":
    "We have three plans: Starter ($1,497/mo), Professional ($2,997/mo), and Enterprise (custom pricing). All plans include setup, training, and a 14-day free trial. Would you like more details?",
  "talk to a human":
    "Of course! I'll connect you with one of our specialists. You can also book a call directly through our website. Would you like me to help you schedule a time?",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now(),
      type: "user",
      text: messageText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const lowerText = messageText.toLowerCase();
      let response = "Thank you for your message! Our team specializes in AI solutions for real estate. Would you like to book a free demo to see how we can help your agency?";

      for (const [key, value] of Object.entries(botResponses)) {
        if (lowerText.includes(key) || key.includes(lowerText.slice(0, 15).toLowerCase())) {
          response = value;
          break;
        }
      }

      const botMessage: Message = {
        id: Date.now() + 1,
        type: "bot",
        text: response,
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMessage]);
    }, 1200 + Math.random() * 800);
  };

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl shadow-surface-900/20 border border-surface-200 overflow-hidden flex flex-col"
            style={{ maxHeight: "min(600px, calc(100vh - 140px))" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-surface-900 to-surface-800 text-white">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-9 h-9 bg-white/10 rounded-xl">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Nexion AI Assistant</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-accent-400 rounded-full" />
                    <span className="text-xs text-surface-300">Online now</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-50/50 min-h-[280px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.type === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${
                    msg.type === "bot"
                      ? "bg-primary-100"
                      : "bg-surface-200"
                  }`}>
                    {msg.type === "bot" ? (
                      <Bot className="w-3.5 h-3.5 text-primary-600" />
                    ) : (
                      <User className="w-3.5 h-3.5 text-surface-600" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.type === "bot"
                        ? "bg-white text-surface-700 rounded-bl-md shadow-sm border border-surface-100"
                        : "bg-primary-600 text-white rounded-br-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-2.5">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-100 shrink-0">
                    <Bot className="w-3.5 h-3.5 text-primary-600" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-surface-100">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-surface-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-surface-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-surface-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 py-3 border-t border-surface-100 bg-white">
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => handleSend(reply)}
                      className="px-3 py-1.5 text-xs font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-full border border-primary-100 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="px-4 py-3 border-t border-surface-100 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 text-sm bg-surface-50 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all placeholder:text-surface-400"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="flex items-center justify-center w-10 h-10 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 15 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-all duration-300 hover:scale-110 ${
          isOpen
            ? "bg-surface-700 hover:bg-surface-600 shadow-surface-900/30"
            : "bg-gradient-to-br from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 shadow-primary-600/40 animate-pulse-glow"
        }`}
        aria-label="Toggle chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageSquare className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification dot */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-accent-500 border-2 border-white" />
          </span>
        )}
      </motion.button>
    </>
  );
}
