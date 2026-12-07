import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, ArrowLeft, Sparkles, Glasses, Sun, Package, HelpCircle, Mail } from 'lucide-react';

// A scripted guide, not a live agent: every answer below is fixed text that
// describes what this demo shop really does.
const TOPICS = [
  {
    id: 'frames',
    icon: Glasses,
    label: 'Find a frame',
    answer: 'The collection shows real frames from 10 brands, each with a credited photo. Filter them by type, brand, shape, material, colour or price.',
    links: [
      { to: '/glasses?type=optical', label: 'Optical frames' },
      { to: '/sunglasses', label: 'Sunglasses' },
      { to: '/brands', label: 'The brands' },
    ],
  },
  {
    id: 'tint',
    icon: Sun,
    label: 'Try a tint',
    answer: 'Through the Lens shows a scene through 9 tints in 6 settings. It is an aesthetic simulation: it does not reproduce UV protection, polarisation or prescription lenses.',
    links: [{ to: '/through-the-lens', label: 'Open the lens studio' }],
  },
  {
    id: 'orders',
    icon: Package,
    label: 'My orders',
    answer: 'Orders placed here are demo orders: no payment is taken and nothing ships. You can see and cancel them from your account.',
    links: [{ to: '/orders', label: 'My orders' }],
  },
  {
    id: 'demo',
    icon: HelpCircle,
    label: 'About this demo',
    answer: 'OpticGlass is a portfolio project by Shay Acoca (React, Node.js, MongoDB). The frames are real, the shop is not: it is not affiliated with these brands, and its prices are demo prices.',
    links: [{ to: '/faq', label: 'Read the FAQ' }],
  },
  {
    id: 'contact',
    icon: Mail,
    label: 'Contact',
    answer: 'The contact form stores your message in the demo database, where the admin dashboard can read it. There is no phone line.',
    links: [{ to: '/contact', label: 'Contact form' }],
  },
];

const WELCOME = { from: 'bot', text: 'Hello! I am the OpticGlass guide. Pick a topic below.' };

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [showMenu, setShowMenu] = useState(true);
  const endRef = useRef(null);
  const openButton = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, showMenu]);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeButton.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    openButton.current?.focus();
  };

  const ask = (topic) => {
    setMessages((m) => [...m, { from: 'user', text: topic.label }, { from: 'bot', text: topic.answer, links: topic.links }]);
    setShowMenu(false);
  };

  const restart = () => {
    setMessages([WELCOME]);
    setShowMenu(true);
  };

  return (
    <>
      <motion.button
        ref={openButton}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open the OpticGlass guide"
        aria-expanded={isOpen}
        data-testid="chat-open"
        className={`fixed bottom-4 right-4 z-50 h-12 w-12 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 bg-gradient-to-br from-[#c9a227] via-[#d4af37] to-[#e5c04a] rounded-2xl shadow-[0_8px_32px_rgba(201,162,39,0.4)] flex items-center justify-center transition-all duration-500 ${isOpen ? 'pointer-events-none scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle size={24} className="text-black" aria-hidden="true" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-labelledby="og-guide-title"
            data-testid="chat-panel"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-4 right-4 z-50 flex h-[560px] max-h-[calc(100dvh-6rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:bottom-6 sm:right-6"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0a0a0a] to-[#1a1a1a] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#c9a227] to-[#d4af37]">
                  <Sparkles size={20} className="text-black" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="og-guide-title" className="font-semibold text-white">OpticGlass guide</h2>
                  <p className="text-xs text-white/60">Scripted answers · demo shop</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {!showMenu && (
                  <button
                    type="button"
                    onClick={restart}
                    aria-label="Back to topics"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    <ArrowLeft size={20} />
                  </button>
                )}
                <button
                  ref={closeButton}
                  type="button"
                  onClick={close}
                  aria-label="Close the guide"
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4" aria-live="polite">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                      msg.from === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-[#c9a227] to-[#d4af37] text-black'
                        : 'rounded-bl-sm bg-white text-gray-800 shadow-md'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    {msg.links && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {msg.links.map((l) => (
                          <Link
                            key={l.to}
                            to={l.to}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex min-h-[36px] items-center rounded-full border border-[#c9a227]/50 px-3 text-xs font-medium text-[#8a6d12] transition hover:bg-[#c9a227] hover:text-black"
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {showMenu ? (
                <div className="grid grid-cols-2 gap-2">
                  {TOPICS.map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => ask(t)}
                        data-testid={`chat-topic-${t.id}`}
                        className="flex min-h-[84px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-3 text-center shadow-sm transition hover:shadow-md"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c9a227]/15 text-[#8a6d12]">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium text-gray-700">{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowMenu(true)}
                  className="w-full rounded-xl border border-dashed border-gray-300 p-3 text-xs font-medium text-gray-600 transition hover:border-[#c9a227] hover:text-gray-900"
                >
                  Another question
                </button>
              )}
              <div ref={endRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
