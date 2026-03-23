import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, BookOpen, Target, Route, Maximize2, Minimize2, Plus, MessageSquare, Trash2, Menu, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface SalomaoPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

const quickActions = [
  { icon: BookOpen, label: "O que estudar?" },
  { icon: Target, label: "Desafio" },
  { icon: Route, label: "Trilha" },
];

// Custom Salomão Robot Icon Component
function SalomaoIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      stroke="currentColor" 
      strokeWidth="1.5"
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="3" r="1" fill="currentColor" />
      <line x1="12" y1="4" x2="12" y2="6" />
      <rect x="5" y="6" width="14" height="10" rx="3" />
      <circle cx="9" cy="11" r="1.5" fill="currentColor" />
      <circle cx="15" cy="11" r="1.5" fill="currentColor" />
      <path d="M9 14c0 0 1.5 1.5 3 1.5s3-1.5 3-1.5" />
      <line x1="10" y1="16" x2="10" y2="18" />
      <line x1="14" y1="16" x2="14" y2="18" />
      <rect x="7" y="18" width="10" height="4" rx="1" />
    </svg>
  );
}

const createInitialMessage = (): Message => ({
  id: "1",
  role: "assistant",
  content: "Olá! 👋 Sou o Salomão. Como posso te ajudar?",
  timestamp: new Date(),
});

const initialConversation: Conversation = {
  id: "1",
  title: "Nova conversa",
  messages: [createInitialMessage()],
  createdAt: new Date(),
};

export function SalomaoPopup({ isOpen, onClose }: SalomaoPopupProps) {
  const [message, setMessage] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([initialConversation]);
  const [activeConversationId, setActiveConversationId] = useState("1");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const messages = activeConversation?.messages || [];

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Focus input when popup opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const createNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: "Nova conversa",
      messages: [createInitialMessage()],
      createdAt: new Date(),
    };
    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
  };

  const deleteConversation = (id: string) => {
    if (conversations.length === 1) {
      createNewConversation();
    }
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeConversationId === id) {
      const remaining = conversations.filter(c => c.id !== id);
      if (remaining.length > 0) {
        setActiveConversationId(remaining[0].id);
      }
    }
  };

  const updateConversationTitle = (convId: string, firstUserMessage: string) => {
    const title = firstUserMessage.slice(0, 30) + (firstUserMessage.length > 30 ? "..." : "");
    setConversations(prev => prev.map(c => 
      c.id === convId ? { ...c, title } : c
    ));
  };

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: message.trim(),
      timestamp: new Date(),
    };

    // Update conversation with new message
    setConversations(prev => prev.map(c => 
      c.id === activeConversationId 
        ? { ...c, messages: [...c.messages, userMessage] }
        : c
    ));

    // Update title if this is the first user message
    if (messages.filter(m => m.role === "user").length === 0) {
      updateConversationTitle(activeConversationId, message.trim());
    }

    setMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "Ótima pergunta! Baseado no seu progresso, recomendo focar no módulo de Vendas B2B. Você já completou 60% da trilha! 🎯",
        "Analisando seu histórico, vejo que você tem interesse em Marketing Digital. Que tal explorar o desafio de Pitch?",
        "Entendi! Sugiro revisar os fundamentos de Copy antes de avançar. Isso vai fortalecer sua base.",
      ];
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        timestamp: new Date(),
      };
      
      setConversations(prev => prev.map(c => 
        c.id === activeConversationId 
          ? { ...c, messages: [...c.messages, aiMessage] }
          : c
      ));
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action: string) => {
    setMessage(action);
    setTimeout(() => handleSend(), 100);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={cn(
              "fixed z-[60] overflow-hidden shadow-2xl border border-primary/20 flex flex-col",
              // Fullscreen mode (mobile & desktop)
              isFullscreen
                ? "inset-2 sm:inset-4 rounded-2xl max-h-none"
                : [
                    // Mobile: bottom sheet
                    "bottom-16 left-3 right-3 rounded-2xl max-h-[75vh]",
                    // Desktop: floating
                    "sm:bottom-8 sm:right-8 sm:left-auto sm:top-auto sm:w-[480px] sm:h-[550px] sm:max-h-[80vh]"
                  ],
              // Desktop fullscreen has sidebar
              isFullscreen && "sm:flex-row"
            )}
            style={{
              background: "linear-gradient(180deg, hsl(150 30% 10%) 0%, hsl(160 25% 6%) 100%)",
            }}
          >
            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
              {showMobileSidebar && (
                <motion.div
                  initial={{ opacity: 0, x: -200 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -200 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="absolute inset-0 z-10 flex flex-col bg-black/95 sm:hidden rounded-2xl"
                >
                  {/* Mobile Sidebar Header */}
                  <div className="flex items-center justify-between p-3 border-b border-white/10">
                    <h4 className="text-sm font-medium text-white">Conversas</h4>
                    <button
                      onClick={() => setShowMobileSidebar(false)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* New conversation button */}
                  <div className="p-2 border-b border-white/10">
                    <button
                      onClick={() => {
                        createNewConversation();
                        setShowMobileSidebar(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-white/20 text-white/80 hover:bg-white/10 text-xs"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Nova conversa
                    </button>
                  </div>

                  {/* Conversations List */}
                  <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {conversations.map((conv) => (
                      <div
                        key={conv.id}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors",
                          conv.id === activeConversationId
                            ? "bg-primary/20 text-white"
                            : "text-white/60 hover:bg-white/10 hover:text-white"
                        )}
                        onClick={() => {
                          setActiveConversationId(conv.id);
                          setShowMobileSidebar(false);
                        }}
                      >
                        <MessageSquare className="h-4 w-4 flex-shrink-0" />
                        <span className="flex-1 text-xs truncate">{conv.title}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteConversation(conv.id);
                          }}
                          className="p-1.5 hover:bg-white/10 rounded"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-white/50" />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Desktop Sidebar - Only in fullscreen mode */}
            {isFullscreen && (
              <div className="hidden sm:flex w-64 flex-col border-r border-white/10 bg-black/20">
                {/* Sidebar Header */}
                <div className="p-3 border-b border-white/10">
                  <button
                    onClick={createNewConversation}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-white/20 text-white/80 hover:bg-white/10 hover:text-white transition-colors text-sm"
                  >
                    <Plus className="h-4 w-4" />
                    Nova conversa
                  </button>
                </div>

                {/* Conversations List */}
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {conversations.map((conv) => (
                    <div
                      key={conv.id}
                      className={cn(
                        "group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors",
                        conv.id === activeConversationId
                          ? "bg-primary/20 text-white"
                          : "text-white/60 hover:bg-white/10 hover:text-white"
                      )}
                      onClick={() => setActiveConversationId(conv.id)}
                    >
                      <MessageSquare className="h-4 w-4 flex-shrink-0" />
                      <span className="flex-1 text-sm truncate">{conv.title}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteConversation(conv.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-all"
                      >
                        <Trash2 className="h-3 w-3 text-white/50 hover:text-red-400" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Sidebar Footer */}
                <div className="p-3 border-t border-white/10">
                  <p className="text-[10px] text-white/30 text-center">
                    {conversations.length} conversa{conversations.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            )}

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Header */}
              <div className="flex items-center justify-between p-2.5 sm:p-4 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  {/* Mobile menu button */}
                  <button
                    onClick={() => setShowMobileSidebar(true)}
                    className="flex sm:hidden h-7 w-7 items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                  >
                    <Menu className="h-4 w-4" />
                  </button>
                  <div className="flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-br from-primary to-emerald-600 shadow-lg shadow-primary/30">
                    <SalomaoIcon className="h-3.5 w-3.5 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-base font-semibold text-white flex items-center gap-1 sm:gap-2">
                      Salomão 
                      <span className="text-[9px] sm:text-xs px-1 py-0.5 rounded bg-primary/20 text-primary font-medium">IA</span>
                    </h3>
                    <p className="text-[9px] sm:text-xs text-white/60">Mentor inteligente</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 sm:gap-1">
                  {/* Fullscreen toggle - mobile & desktop */}
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    )}
                  </button>
                  <button
                    onClick={onClose}
                    className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-2 sm:gap-3",
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    {/* Avatar */}
                    {msg.role === "assistant" ? (
                      <div className="flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-emerald-600">
                        <SalomaoIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
                      </div>
                    ) : (
                      <div className="flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/20">
                        <span className="text-xs sm:text-sm font-medium text-white">U</span>
                      </div>
                    )}
                    
                    {/* Message Bubble */}
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5",
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : "bg-white/10 text-white/90 rounded-tl-sm"
                      )}
                    >
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </p>
                      <p className={cn(
                        "text-[9px] sm:text-[10px] mt-1",
                        msg.role === "user" ? "text-primary-foreground/60" : "text-white/40"
                      )}>
                        {msg.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex gap-2 sm:gap-3">
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-emerald-600">
                      <SalomaoIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <div className="bg-white/10 rounded-2xl rounded-tl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                          className="w-2 h-2 bg-white/60 rounded-full"
                        />
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-white/60 rounded-full"
                        />
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-white/60 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions - Show only when few messages */}
              {messages.length <= 2 && (
                <div className="px-3 pb-2 sm:px-4 sm:pb-3 flex-shrink-0">
                  <p className="text-[10px] sm:text-xs text-white/40 mb-2">Sugestões rápidas:</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {quickActions.map((action) => (
                      <button
                        key={action.label}
                        onClick={() => handleQuickAction(action.label)}
                        className="flex items-center gap-1 sm:gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs text-white/80 hover:bg-primary/20 hover:text-white transition-colors"
                      >
                        <action.icon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                        <span>{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-3 sm:p-4 border-t border-white/10 flex-shrink-0">
                <div className="flex items-center gap-2 sm:gap-3 rounded-xl bg-white/10 px-3 py-2 sm:px-4 sm:py-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Escreva sua mensagem..."
                    disabled={isTyping}
                    className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-white/40 outline-none disabled:opacity-50"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!message.trim() || isTyping}
                    className={cn(
                      "flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg transition-colors flex-shrink-0",
                      message.trim() && !isTyping
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-white/10 text-white/40 cursor-not-allowed"
                    )}
                  >
                    <Send className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                </div>
                <p className="text-[9px] sm:text-[10px] text-white/30 text-center mt-2">
                  Salomão pode cometer erros. Verifique informações importantes.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function SalomaoTrigger({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary via-primary to-emerald-600 shadow-xl shadow-primary/40 hover:shadow-primary/60 transition-all group"
    >
      {/* Glow ring animation */}
      <motion.div
        className="absolute inset-0 rounded-full bg-primary/30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <SalomaoIcon className="h-6 w-6 sm:h-7 sm:w-7 text-white relative z-10 group-hover:scale-110 transition-transform" />
    </motion.button>
  );
}
