"use client";
import React from "react";
import { ConfirmDeleteModal } from "./components/DeleteModal";
import { EditUserModal } from "./components/EditModal";
import { ModalPortal } from "./components/ModalPortal";

export default function Page() {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Hello");
  };

  const [user, setUser] = React.useState({ id: "u_123", name: "Ada Lovelace" });

  const onEdit = (name: string) => {
    setUser((prev) => ({ ...prev, name }));
  };

  return (
    <form onSubmit={onSubmit} className="gap-y-3">
      <div>
        <ModalPortal hideBtn>
          {({ isOpen, open, close, Portal }) => (
            <>
              <button type="button" onClick={open}>
                Edit user
              </button>
              <Portal>
                <EditUserModal
                  userId={user.id}
                  initialName={user.name}
                  onSave={onEdit}
                  onClose={close}
                  isOpen={isOpen}
                />
              </Portal>
            </>
          )}
        </ModalPortal>
      </div>
      <div>
        <ModalPortal>
          {({ isOpen, close, Portal }) => (
            <>
              <Portal>
                <ConfirmDeleteModal
                  title="Delete file?"
                  resourceName="Quarterly Report.pdf"
                  onConfirm={() => console.log("confirmed delete")}
                  onClose={close}
                  isOpen={isOpen}
                />
              </Portal>
            </>
          )}
        </ModalPortal>
      </div>
    </form>
  );
}
