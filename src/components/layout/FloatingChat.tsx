import { useState } from "react";
import { MessageCircle, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  const chatOptions = [
    {
      name: "Zalo",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
        </svg>
      ),
      color: "bg-blue-500 hover:bg-blue-600",
      url: "https://zalo.me/0909123456",
    },
    {
      name: "Messenger",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.34.29.55l.06 1.72c.02.61.63 1.01 1.19.79l1.93-.77c.17-.07.36-.08.53-.04.9.25 1.86.38 2.86.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm5.89 7.5l-2.89 4.58c-.46.73-1.46.89-2.12.34L10.5 12.5a.75.75 0 00-.9 0l-3.01 2.28c-.4.3-.93-.18-.68-.63l2.89-4.58c.46-.73 1.46-.89 2.12-.34l2.38 1.92a.75.75 0 00.9 0l3.01-2.28c.4-.3.93.18.68.63z"/>
        </svg>
      ),
      color: "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
      url: "https://m.me/thiepcuoihoanggia",
    },
    {
      name: "Hotline",
      icon: <Phone className="w-5 h-5" />,
      color: "bg-green-500 hover:bg-green-600",
      url: "tel:0909123456",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Options */}
      <div
        className={cn(
          "flex flex-col gap-3 mb-4 transition-all duration-300",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        {chatOptions.map((option, index) => (
          <a
            key={option.name}
            href={option.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-3 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 transform",
              option.color,
              isOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
            )}
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            {option.icon}
            <span className="font-medium text-sm whitespace-nowrap">{option.name}</span>
          </a>
        ))}
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110",
          isOpen
            ? "bg-secondary rotate-90"
            : "bg-primary animate-pulse"
        )}
        aria-label="Mở chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Tooltip when closed */}
      {!isOpen && (
        <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-foreground text-background text-sm px-3 py-1.5 rounded-lg shadow-lg animate-bounce">
          Liên hệ ngay!
          <div className="absolute top-full right-4 border-8 border-transparent border-t-foreground" />
        </div>
      )}
    </div>
  );
};

export default FloatingChat;