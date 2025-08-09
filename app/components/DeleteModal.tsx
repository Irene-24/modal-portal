"use client";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

type ConfirmDeleteProps = {
  title: string;
  resourceName: string;
  onConfirm: () => void;
  onClose: () => void;
  isOpen: boolean;
};

export function ConfirmDeleteModal({
  title,
  resourceName,
  onConfirm,
  onClose,
  isOpen,
}: ConfirmDeleteProps) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[9999]" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-150"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>
        <div className="fixed inset-0 flex items-center justify-center p-6">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-150"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-100"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="w-full max-w-md rounded bg-white p-6 shadow">
              <Dialog.Title className="text-lg font-semibold">
                {title}
              </Dialog.Title>
              <p className="mt-2 text-sm text-gray-600">
                This will permanently delete {resourceName}.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  className="rounded border px-3 py-1.5"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-black px-3 py-1.5 text-white"
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                >
                  Delete
                </button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
