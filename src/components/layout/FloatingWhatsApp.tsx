import { MessageCircle } from 'lucide-react';
import { WhatsAppAction } from '@/components/ui/WhatsAppAction';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <WhatsAppAction
        variant="dark"
        size="md"
        label="Chat on WhatsApp"
        className="rounded-full border border-[#153D30] bg-[#153D30] px-4 py-3 text-[#FFFFFF] shadow-card-hover hover:bg-[#102D24]"
      >
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B8F36A]" />
        </span>
        <MessageCircle className="h-4 w-4 text-[#B7FF45]" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only sm:text-xs sm:font-semibold">WhatsApp</span>
      </WhatsAppAction>
    </div>
  );
}
