import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/utils/cn';
import { getWhatsAppLink } from '@/utils/whatsapp';

interface WhatsAppActionProps {
  message?: string;
  children?: ReactNode;
  variant?: 'primary' | 'dark' | 'secondary' | 'outline-light' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

export function WhatsAppAction({
  message,
  children,
  variant = 'primary',
  size = 'md',
  className,
  label = 'Chat on WhatsApp',
}: WhatsAppActionProps) {
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const wa = getWhatsAppLink(message);

  useEffect(() => {
    if (!showSetupModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSetupModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSetupModal]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wa.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (wa.configured && wa.url) {
    return (
      <Button
        href={wa.url}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        size={size}
        className={className}
        onClick={() => trackEvent('whatsapp_click', { context: label })}
      >
        {children ?? (
          <>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </Button>
    );
  }

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => {
          trackEvent('whatsapp_unconfigured_modal_open', { context: label });
          setShowSetupModal(true);
        }}
      >
        {children ?? (
          <>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </Button>

      {showSetupModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171C1B]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-config-modal-title"
          onClick={() => setShowSetupModal(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-[#E5E9E3] bg-[#FFFFFF] p-6 shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowSetupModal(false)}
              aria-label="Close WhatsApp notice"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#4B5563] hover:bg-[#F5F6F2] hover:text-[#151B18]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5 text-[#153D30]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <h3 id="wa-config-modal-title" className="font-display text-lg font-bold text-[#151B18]">
                WhatsApp Number Not Configured Yet
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              To enable direct Click-to-Chat links, set{' '}
              <code className="rounded bg-[#F5F6F2] px-1.5 py-0.5 font-mono text-xs text-[#153D30]">
                VITE_WHATSAPP_NUMBER
              </code>{' '}
              in your environment configuration. Meanwhile, you can submit your inquiry directly using our Contact form.
            </p>

            <div className="mt-4 rounded-xl border border-[#E5E9E3] bg-[#F5F6F2] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Prepared Inquiry Message
              </p>
              <p className="mt-1.5 text-sm text-[#151B18]">{wa.message}</p>
            </div>

            <div className={cn('mt-5 flex flex-wrap gap-3')}>
              <Button type="button" variant="secondary" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#153D30]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Message</span>
                  </>
                )}
              </Button>
              <Link
                to={`/contact?notes=${encodeURIComponent(wa.message)}`}
                onClick={() => setShowSetupModal(false)}
                className="inline-flex items-center justify-center rounded-lg bg-[#B8F36A] px-4 py-2 text-xs font-semibold text-[#151B18] hover:bg-[#a9e858]"
              >
                Open Contact Form
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
