import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/** Floating WhatsApp button, bottom right. Icon only: the number is never shown. */
export function WhatsAppButton({ href, label }: { href: string | null; label: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-6 bottom-6 z-90 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 max-md:right-4 max-md:bottom-4 max-md:size-12"
    >
      <WhatsAppIcon />
    </a>
  );
}
