"use client";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";

type EditUserProps = {
  userId: string;
  initialName: string;
  onSave: (name: string) => void;
  onClose: () => void;
  isOpen: boolean;
};

export function EditUserModal({
  userId,
  initialName,
  onSave,
  onClose,
  isOpen,
}: EditUserProps) {
  const [name, setName] = useState(initialName);

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[9999]" onClose={onClose}>
        <div className="fixed inset-0 bg-black/40" />
        <div className="fixed inset-0 flex items-center justify-center p-6">
          <Dialog.Panel className="w-full max-w-lg rounded bg-white p-6 shadow">
            <Dialog.Title className="text-lg font-semibold">
              Edit user
            </Dialog.Title>
            <p className="text-xs text-gray-500 mt-1">User ID: {userId}</p>
            <input
              className="mt-4 w-full text-black rounded border p-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="mt-6 flex justify-end gap-2">
              <button className="rounded border px-3 py-1.5" onClick={onClose}>
                Cancel
              </button>
              <button
                type="submit"
                className="rounded bg-black px-3 py-1.5 text-white"
                onClick={() => {
                  onSave(name);
                  onClose();
                }}
              >
                Save
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
