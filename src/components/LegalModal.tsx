import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  const isPrivacy = doc === 'privacy';

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          key="legal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/60 p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="legal-panel"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
              <h2
                id="legal-modal-title"
                className="font-headline text-title-lg text-light-on-surface"
              >
                {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container text-light-on-surface hover:bg-light-lime-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
              {isPrivacy ? (
                <>
                  <p>
                    TZS Pixels uses the contact details you submit in our growth
                    review form solely to review your brand and reply to your
                    request.
                  </p>
                  <p>
                    We never sell, rent, or share your contact information or store
                    data with third parties. To request deletion of your details,
                    email partners@tzspixels.com.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All growth reviews are provided with no obligation or lock-in.
                    Paid engagements begin only after you approve a written scope
                    and quote.
                  </p>
                  <p>
                    All custom code, ad accounts, analytics setups, 3D files, and
                    video footage produced during a paid sprint belong fully to your
                    brand upon handover.
                  </p>
                </>
              )}
            </div>

            <div className="pt-gutter-xs flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] rounded-md bg-light-lime-container text-light-on-lime-container px-gutter-lg py-2.5 font-label text-label-lg border border-light-on-lime-container/20 hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
