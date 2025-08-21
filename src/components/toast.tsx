"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type Toast = {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "success" | "error";
};

type Ctx = {
  add: (t: Omit<Toast, "id">) => void;
  remove: (id: string) => void;
};

const ToastContext = createContext<Ctx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current[id];
    if (timer) {
      clearTimeout(timer);
      delete timers.current[id];
    }
  }, []);

  const add = useCallback(
    (toast: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).slice(2);
      const next: Toast = { id, ...toast };
      setToasts((prev) => [next, ...prev]);
      timers.current[id] = setTimeout(() => remove(id), 3000);
    },
    [remove],
  );

  useEffect(
    () => () => {
      Object.values(timers.current).forEach(clearTimeout);
    },
    [],
  );

  return (
    <ToastContext.Provider value={{ add, remove }}>
      {children}
      <Toaster toasts={toasts} onClose={remove} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

function Toaster({ toasts, onClose }: { toasts: Toast[]; onClose: (id: string) => void }) {
  return (
    <div className="fixed right-3 bottom-3 z-50 flex w-[calc(100%-1.5rem)] flex-col gap-2 sm:w-80">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={
            `bg-background/95 flex items-start gap-2 rounded-md border p-3 text-sm shadow-sm backdrop-blur ` +
            (t.variant === "success"
              ? "border-emerald-400/50"
              : t.variant === "error"
                ? "border-rose-400/50"
                : "border-black/20 dark:border-white/20")
          }
        >
          <div className="mt-0.5">
            {t.variant === "success" ? (
              <span aria-hidden>✅</span>
            ) : t.variant === "error" ? (
              <span aria-hidden>⚠️</span>
            ) : (
              <span aria-hidden>ℹ️</span>
            )}
          </div>
          <div className="flex-1">
            {t.title && <div className="font-medium">{t.title}</div>}
            {t.description && <div className="opacity-80">{t.description}</div>}
          </div>
          <button
            onClick={() => onClose(t.id)}
            aria-label="Dismiss notification"
            className="text-xs opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
