import { MessageCircle } from "lucide-react";

const WA_URL = "https://wa.me/5511940494942";

export function WhatsAppFloat() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-transform hover:scale-110"
      style={{
        background: "linear-gradient(135deg, #25D366, #128C7E)",
        boxShadow: "0 10px 40px oklch(0.7 0.2 145 / 0.5), 0 0 0 6px oklch(0.7 0.2 145 / 0.15)",
      }}
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 rounded-full pulse-glow" style={{ boxShadow: "0 0 0 6px oklch(0.7 0.2 145 / 0.2)" }} />
    </a>
  );
}
