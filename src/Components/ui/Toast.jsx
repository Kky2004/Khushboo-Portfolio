import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiAlertCircle, FiCheckCircle, FiX } from "react-icons/fi";

// toast: { type: "success" | "error", message: string } | null
export default function Toast({ toast, onDismiss, duration = 5000 }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [toast, onDismiss, duration]);

  const Icon = toast?.type === "error" ? FiAlertCircle : FiCheckCircle;

  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="card pointer-events-auto flex w-full max-w-sm items-start gap-3 p-4"
          >
            <Icon
              aria-hidden="true"
              className={`mt-0.5 shrink-0 text-lg ${
                toast.type === "error" ? "text-danger" : "text-success"
              }`}
            />
            <p className="flex-1 text-sm">{toast.message}</p>
            <button
              type="button"
              onClick={onDismiss}
              className="text-muted transition hover:text-fg"
              aria-label="Dismiss notification"
            >
              <FiX aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
