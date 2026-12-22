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
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-mdb-teal-deep/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="legal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-[12px] bg-mdb-canvas border border-mdb-hairline shadow-[var(--shadow-mdb-modal)] p-6 sm:p-8 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-mdb-hairline pb-4">
              <h2
                id="legal-modal-title"
                className="font-headline text-[22px] font-medium text-mdb-ink"
              >
                {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-mdb-surface-soft text-mdb-ink hover:bg-mdb-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-[15px] leading-[1.6] text-mdb-slate">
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

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-mdb-green text-mdb-on-primary px-6 py-2.5 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-mdb-green-dark transition-colors cursor-pointer"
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
