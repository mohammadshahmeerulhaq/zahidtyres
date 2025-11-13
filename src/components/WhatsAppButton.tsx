import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "+922134311045"; // Replace with actual WhatsApp business number
  const message = encodeURIComponent("Hello, I'm interested in your tyre products. Can you help me?");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-glow hover:scale-110 transition-smooth group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-sm font-medium px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
