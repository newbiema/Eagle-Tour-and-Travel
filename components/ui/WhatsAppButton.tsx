import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  message: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variants = {
  primary:
    "bg-trust text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 focus-visible:outline-trust",
  secondary:
    "border border-trust bg-white text-trust hover:bg-blue-50 focus-visible:outline-trust",
  light:
    "border border-white/50 bg-white text-navy hover:bg-blue-50 focus-visible:outline-white",
};

export function WhatsAppButton({
  message,
  children,
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(siteConfig.whatsappNumber, message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
      aria-label={`${children} on WhatsApp`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {children}
    </a>
  );
}
