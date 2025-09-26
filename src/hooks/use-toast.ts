"use client";

import * as React from "react";

export type ToastVariant = "default" | "success" | "error" | "info";

export type ToastActionElement = React.ReactElement;

export interface ToastOptions {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
  // Pass-through props for your <Toast {...props} />
  duration?: number;
  open?: boolean;
  variant?: ToastVariant;
  [key: string]: any;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

type ToastState = {
  toasts: ToastItem[];
};

type Listener = (s: ToastState) => void;

// --- tiny store -------------------------------------------------------------

const state: ToastState = { toasts: [] };
const listeners = new Set<Listener>();

function setState(next: Partial<ToastState>) {
  Object.assign(state, next);
  listeners.forEach((l) => l(state));
}

function genId() {
  return Math.random().toString(36).slice(2, 9);
}

function pushToast(opts: ToastOptions) {
  const id = opts.id ?? genId();
  const item: ToastItem = { id, open: true, ...opts };
  setState({ toasts: [...state.toasts, item] });
  return id;
}

function dismiss(id?: string) {
  setState({
    toasts: state.toasts.map((t) =>
      id ? (t.id === id ? { ...t, open: false } : t) : { ...t, open: false }
    ),
  });
}

function remove(id?: string) {
  setState({ toasts: id ? state.toasts.filter((t) => t.id !== id) : [] });
}

// Convenience helpers
function toast(
  message: string | ToastOptions,
  variant: ToastVariant = "default",
  extra?: ToastOptions
) {
  if (typeof message === "string") {
    return pushToast({
      title: variant === "default" ? message : undefined,
      description: variant === "default" ? undefined : message,
      variant,
      ...extra,
    });
  }
  return pushToast(message);
}

toast.success = (msg: string | ToastOptions, extra?: ToastOptions) =>
  typeof msg === "string"
    ? pushToast({ title: "Success", description: msg, variant: "success", ...extra })
    : pushToast({ variant: "success", ...msg });

toast.error = (msg: string | ToastOptions, extra?: ToastOptions) =>
  typeof msg === "string"
    ? pushToast({ title: "Error", description: msg, variant: "error", ...extra })
    : pushToast({ variant: "error", ...msg });

toast.info = (msg: string | ToastOptions, extra?: ToastOptions) =>
  typeof msg === "string"
    ? pushToast({ title: "Info", description: msg, variant: "info", ...extra })
    : pushToast({ variant: "info", ...msg });

// --- Hook -------------------------------------------------------------------

export function useToast() {
  const [current, setCurrent] = React.useState<ToastState>(state);

  React.useEffect(() => {
    const listener: Listener = (s) => setCurrent({ ...s });
    listeners.add(listener);
    return () => void listeners.delete(listener);
  }, []);

  return {
    toasts: current.toasts,
    toast,
    dismiss,
    remove,
  };
}

// Optional named exports if you want to import helpers directly
export { toast, dismiss, remove };
