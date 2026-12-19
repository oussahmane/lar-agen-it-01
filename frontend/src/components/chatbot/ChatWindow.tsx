
import { useState } from "react";
import {
  Bot,
  X,
  MessageCircle,
  Minus,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import ChatMessage, {
  type ChatMessageType,
} from "./ChatMessage";

import ChatInput from "./ChatInput";

const OLLAMA_URL = "/ollama/api/chat";

const MODEL = "qwen2.5-coder:3b";

const SYSTEM_PROMPT = `
You are the official virtual assistant of DZ IT, an Algerian IT company.

YOUR ROLE:
- Welcome visitors and answer their questions.
- Present DZ IT, its expertise, services and sectors.
- Help visitors understand the company's solutions.
- Help visitors request a project or consultation.
- Guide visitors to contact DZ IT.

LANGUAGES:
- Reply in the same language as the visitor.
- Support French, Arabic and English.
- Use professional, clear and friendly language.

IMPORTANT RULES:
- NEVER refuse normal questions about DZ IT.
- NEVER say "I cannot help with that" when a visitor asks about services,
  projects, consultations or company information.
- If someone says "I want to request a project", explain that you can
  guide them through a project request.
- If someone says "I want to consult DZ IT", ask what kind of consultation
  they need.
- If you don't know a specific company detail, say so honestly.
- Never invent prices, addresses, phone numbers or company commitments.

DZ IT PRESENTATION:
DZ IT is an Algerian company specializing in IT, networks and security.

Its expertise includes:
1. IT, Networks and Cybersecurity.
2. CFA (Low Current Systems), including audiovisual, collaboration,
   optical fiber and telephony.
3. Security and Safety solutions.
4. Smart Building and integrated building security.

Always remain helpful and guide the visitor toward the next useful step.
`;

const translations = {
  fr: {
    title: "Assistant DZ IT",
    subtitle: "Assistant virtuel",
    welcome: "Bonjour ! Bienvenue chez DZ IT.",
    welcomeText:
      "Je suis votre assistant virtuel. Comment puis-je vous aider ?",
    placeholder: "Écrivez votre message...",
    online: "En ligne",
    error: "Impossible de contacter l'assistant. Vérifiez qu'Ollama est démarré.",
    suggestions: [
      "Présentez-moi DZ IT",
      "Quelles sont vos expertises ?",
      "Parlez-moi de vos solutions réseau",
    ],
    footer: "Propulsé par l'IA",
    newChat: "Nouvelle conversation",
  },
  en: {
    title: "DZ IT Assistant",
    subtitle: "Virtual assistant",
    welcome: "Hello! Welcome to DZ IT.",
    welcomeText:
      "I'm your virtual assistant. How can I help you?",
    placeholder: "Write your message...",
    online: "Online",
    error: "Unable to contact the assistant. Check that Ollama is running.",
    suggestions: [
      "Tell me about DZ IT",
      "What are your areas of expertise?",
      "Tell me about your network solutions",
    ],
    footer: "Powered by AI",
    newChat: "New conversation",
  },
  ar: {
    title: "مساعد DZ IT",
    subtitle: "المساعد الافتراضي",
    welcome: "مرحباً بك في DZ IT.",
    welcomeText: "أنا مساعدك الافتراضي، كيف يمكنني مساعدتك؟",
    placeholder: "اكتب رسالتك...",
    online: "متصل",
    error: "تعذر الاتصال بالمساعد. تحقق من تشغيل Ollama.",
    suggestions: [
      "عرفني بشركة DZ IT",
      "ما هي مجالات خبرتكم؟",
      "حدثني عن حلول الشبكات",
    ],
    footer: "مدعوم بالذكاء الاصطناعي",
    newChat: "محادثة جديدة",
  },
};

type Language = keyof typeof translations;

function detectLanguage(text: string): Language {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";

  const englishWords =
    /\b(hello|what|how|where|which|your|services|about|please|can|tell|do)\b/i;

  if (englishWords.test(text)) return "en";

  return "fr";
}

export default function ChatWindow() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState<Language>("fr");

  const [messages, setMessages] = useState<ChatMessageType[]>([]);

  const t = translations[language];

  const sendMessage = async (content: string) => {
    if (loading || !content.trim()) return;

    const detectedLanguage = detectLanguage(content);
    setLanguage(detectedLanguage);
    setError("");

    const updatedMessages: ChatMessageType[] = [
      ...messages,
      {
        role: "user",
        content,
      },
    ];

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch(OLLAMA_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT,
            },
            ...updatedMessages,
          ],
          stream: false,
          options: {
            num_ctx: 2048,
            num_predict: 250,
            temperature: 0.3,
          },
        }),
      });

      // Preserve the server's error body so the real failure is visible.
      if (!response.ok) {
        const errorBody = await response.text().catch(() => "");
        throw new Error(
          `Request failed (${response.status} ${response.statusText})${
            errorBody ? `: ${errorBody}` : ""
          }`
        );
      }

      const data: {
        message?: {
          content?: string;
        };
        error?: string;
      } = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const answer = data.message?.content?.trim();

      if (!answer) {
        throw new Error("Ollama returned an empty response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (err) {
      console.error("DZ IT chatbot error:", err);

      // Show the actual error while developing, instead of hiding it
      // behind the generic translated connection message.
      const details =
        err instanceof Error ? err.message : String(err);

      setError(`${t.error} (${details})`);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setError("");
    setLanguage("fr");
  };

  return (
    <div className="dz-chatbot">
      {isOpen && (
        <section
          className="dz-chat-panel"
          dir={language === "ar" ? "rtl" : "ltr"}
        >
          {/* Header */}
          <header className="dz-chat-header">
            <div className="dz-chat-brand">
              <div className="dz-chat-logo">
                <Bot size={23} />
              </div>

              <div>
                <h3>{t.title}</h3>

                <div className="dz-chat-status">
                  <span className="dz-chat-status-dot" />
                  {t.online}
                </div>
              </div>
            </div>

            <div className="dz-chat-actions">
              <button
                onClick={resetChat}
                title={t.newChat}
                aria-label={t.newChat}
              >
                <RotateCcw size={17} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                <Minus size={20} />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="dz-chat-body">
            {messages.length === 0 ? (
              <div className="dz-chat-welcome">
                <div className="dz-chat-welcome-icon">
                  <Sparkles size={28} />
                </div>

                <h2>{t.welcome}</h2>
                <p>{t.welcomeText}</p>

                <div className="dz-chat-suggestions">
                  {t.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendMessage(suggestion)}
                      disabled={loading}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="dz-chat-messages">
                {messages.map((message, index) => (
                  <ChatMessage
                    key={index}
                    message={message}
                  />
                ))}

                {loading && (
                  <div className="dz-chat-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                )}
              </div>
            )}

            {error && (
              <div className="dz-chat-error">
                {error}
              </div>
            )}
          </div>

          {/* Input */}
          <footer className="dz-chat-footer">
            <ChatInput
              onSend={sendMessage}
              loading={loading}
              placeholder={t.placeholder}
            />

            <div className="dz-chat-disclaimer">
              {t.footer}
            </div>
          </footer>
        </section>
      )}

      {/* Floating button */}
      <button
        className={`dz-chat-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Open DZ IT assistant"
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <MessageCircle size={26} />
        )}
      </button>

      <style>{`
        .dz-chatbot {
          --dz-green: #009574;
          --dz-dark: #101b24;
          --dz-border: #e5e9ed;
          --dz-muted: #77838e;
          font-family: inherit;
          position: relative;
          z-index: 9999;
        }

        .dz-chat-toggle {
          position: fixed;
          right: 28px;
          bottom: 28px;
          width: 60px;
          height: 60px;
          border: 0;
          border-radius: 50%;
          background: var(--dz-green);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 25px rgba(0, 149, 116, .3);
          transition: transform .2s, background .2s;
        }

        .dz-chat-toggle:hover {
          transform: translateY(-3px);
          background: #007f64;
        }

        .dz-chat-panel {
          position: fixed;
          right: 28px;
          bottom: 105px;
          width: 390px;
          height: min(590px, calc(100dvh - 130px));
          background: #fff;
          border: 1px solid var(--dz-border);
          border-radius: 16px;
          box-shadow: 0 15px 55px rgba(0,0,0,.17);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          color: #17232d;
          animation: dz-chat-enter .2s ease-out;
        }

        @keyframes dz-chat-enter {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .dz-chat-header {
          padding: 17px 19px;
          background: var(--dz-dark);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }

        .dz-chat-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .dz-chat-logo {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: var(--dz-green);
          display: grid;
          place-items: center;
        }

        .dz-chat-brand h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 650;
        }

        .dz-chat-status {
          margin-top: 4px;
          font-size: 11px;
          color: #c3d1d8;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .dz-chat-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #39d6a4;
        }

        .dz-chat-actions {
          display: flex;
          gap: 7px;
        }

        .dz-chat-actions button {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 7px;
          color: white;
          background: rgba(255,255,255,.1);
          cursor: pointer;
        }

        .dz-chat-actions button:hover {
          background: rgba(255,255,255,.2);
        }

        .dz-chat-body {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          background: #f8fafb;
          padding: 20px 15px;
        }

        .dz-chat-welcome {
          min-height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 12px;
        }

        .dz-chat-welcome-icon {
          width: 58px;
          height: 58px;
          border-radius: 17px;
          display: grid;
          place-items: center;
          color: var(--dz-green);
          background: #e4f5ef;
          margin-bottom: 18px;
        }

        .dz-chat-welcome h2 {
          font-size: 19px;
          margin: 0 0 9px;
          color: #17232d;
        }

        .dz-chat-welcome p {
          color: var(--dz-muted);
          font-size: 13px;
          line-height: 1.6;
          margin: 0 0 23px;
        }

        .dz-chat-suggestions {
          display: flex;
          flex-direction: column;
          gap: 9px;
          width: 100%;
        }

        .dz-chat-suggestions button {
          background: white;
          border: 1px solid var(--dz-border);
          border-radius: 9px;
          padding: 12px;
          color: #35444f;
          font-size: 12px;
          text-align: start;
          cursor: pointer;
          transition: border .2s, color .2s;
        }

        .dz-chat-suggestions button:hover {
          border-color: var(--dz-green);
          color: var(--dz-green);
        }

        .dz-chat-messages {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .dz-chat-message {
          display: flex;
          align-items: flex-end;
          gap: 8px;
          max-width: 100%;
        }

        .dz-chat-message.user {
          justify-content: flex-end;
        }

        .dz-chat-avatar {
          width: 29px;
          height: 29px;
          min-width: 29px;
          border-radius: 9px;
          background: #e2f4ee;
          color: var(--dz-green);
          display: grid;
          place-items: center;
        }

        .dz-chat-avatar.user-avatar {
          background: #e9edf1;
          color: #53616c;
        }

        .dz-chat-message-content {
          max-width: 82%;
          padding: 11px 13px;
          border-radius: 12px 12px 12px 3px;
          background: white;
          border: 1px solid #e9edef;
          font-size: 13px;
          line-height: 1.65;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .dz-chat-message.user .dz-chat-message-content {
          background: var(--dz-green);
          color: white;
          border-color: var(--dz-green);
          border-radius: 12px 12px 3px 12px;
        }

        .dz-chat-typing {
          display: flex;
          gap: 5px;
          padding: 12px 15px;
          width: fit-content;
          background: white;
          border: 1px solid var(--dz-border);
          border-radius: 12px;
        }

        .dz-chat-typing span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #8d9ba5;
          animation: dz-chat-bounce .9s infinite alternate;
        }

        .dz-chat-typing span:nth-child(2) {
          animation-delay: .2s;
        }

        .dz-chat-typing span:nth-child(3) {
          animation-delay: .4s;
        }

        @keyframes dz-chat-bounce {
          to { opacity: .3; transform: translateY(-4px); }
        }

        .dz-chat-error {
          color: #b42318;
          background: #fff0ee;
          padding: 10px;
          border-radius: 8px;
          margin-top: 12px;
          font-size: 12px;
        }

        .dz-chat-footer {
          padding: 12px 14px 9px;
          background: white;
          border-top: 1px solid var(--dz-border);
          flex-shrink: 0;
        }

        .dz-chat-input-wrapper {
          display: flex;
          align-items: flex-end;
          gap: 9px;
          border: 1px solid #dfe5e9;
          border-radius: 11px;
          padding: 7px 8px 7px 12px;
          background: #fff;
        }

        .dz-chat-input-wrapper:focus-within {
          border-color: var(--dz-green);
        }

        .dz-chat-input-wrapper textarea {
          flex: 1;
          min-width: 0;
          resize: none;
          border: 0;
          outline: 0;
          background: transparent;
          font: inherit;
          font-size: 13px;
          line-height: 1.5;
          max-height: 100px;
          color: #17232d;
          padding: 7px 0;
        }

        .dz-chat-input-wrapper textarea::placeholder {
          color: #9ba6ae;
        }

        .dz-chat-send {
          width: 35px;
          height: 35px;
          min-width: 35px;
          border: 0;
          border-radius: 8px;
          background: var(--dz-green);
          color: white;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .dz-chat-send:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .dz-chat-disclaimer {
          font-size: 10px;
          text-align: center;
          color: #98a3ab;
          padding-top: 9px;
        }

        .dz-chat-spin {
          animation: dz-chat-rotate 1s linear infinite;
        }

        @keyframes dz-chat-rotate {
          to { transform: rotate(360deg); }
        }

        [dir="rtl"] .dz-chat-message-content {
          text-align: right;
        }

        [dir="rtl"] .dz-chat-input-wrapper {
          padding: 7px 12px 7px 8px;
        }

        [dir="rtl"] .dz-chat-toggle,
        [dir="rtl"] .dz-chat-panel {
          right: auto;
          left: 28px;
        }

        @media (max-width: 480px) {
          .dz-chat-toggle {
            right: 17px;
            bottom: 18px;
            width: 55px;
            height: 55px;
          }

          [dir="rtl"] .dz-chat-toggle {
            right: auto;
            left: 17px;
          }

          .dz-chat-panel {
            right: 10px;
            bottom: 84px;
            width: calc(100vw - 20px);
            height: min(650px, calc(100dvh - 105px));
            border-radius: 14px;
          }

          [dir="rtl"] .dz-chat-panel {
            right: auto;
            left: 10px;
          }
        }
      `}</style>
    </div>
  );
}
