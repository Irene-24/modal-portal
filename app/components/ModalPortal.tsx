"use client";
import * as React from "react";
import { createPortal } from "react-dom";

export type ModalControls = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

type ModalPortalProps = {
  children: (
    args: ModalControls & { Portal: React.FC<{ children: React.ReactNode }> }
  ) => React.ReactNode;
  container?: Element | null;
  initialOpen?: boolean;
  onOpenChange?: (open: boolean) => void;

  hideBtn?: boolean;
};

export function ModalPortal({
  children,
  container,
  initialOpen = false,
  onOpenChange,
  hideBtn = false,
}: ModalPortalProps) {
  const [mounted, setMounted] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(initialOpen);

  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (onOpenChange) onOpenChange(isOpen);
  }, [isOpen, onOpenChange]);

  const open = React.useCallback(() => setIsOpen(true), []);
  const close = React.useCallback(() => setIsOpen(false), []);
  const toggle = React.useCallback(() => setIsOpen((v) => !v), []);

  const Portal = React.useCallback<React.FC<{ children: React.ReactNode }>>(
    ({ children }) => {
      if (!mounted || !isOpen) return null;
      return createPortal(children, container ?? document.body);
    },
    [mounted, isOpen, container]
  );

  const controls = React.useMemo(
    () => ({ isOpen, open, close, toggle }),
    [isOpen, open, close, toggle]
  );

  const renderTrigger = () => {
    if (hideBtn) return null;

    // Default + button
    return (
      <button
        type="button"
        onClick={open}
        className="bg-amber-600 font-black text-lg p-1 rounded-full text-white hover:bg-amber-700 active:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
      >
        +
      </button>
    );
  };

  return (
    <>
      {renderTrigger()}

      {children({ ...controls, Portal })}
    </>
  );
}
