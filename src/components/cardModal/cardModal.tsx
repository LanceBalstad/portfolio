import { useLayoutEffect, useRef } from "react";
import type { CSSProperties, MouseEvent, ReactNode, SyntheticEvent } from "react";
import { modalColor } from "../../data/cards";
import "./cardModal.css";

type CardModalProps = {
  open: boolean;
  title: string;
  color: string;
  onClose: () => void;
  children: ReactNode;
};

const CardModal = ({
  open,
  title,
  color,
  onClose,
  children,
}: CardModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  const handleNativeClose = () => {
    if (open) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="card-modal"
      aria-labelledby="card-modal-title"
      style={
        {
          "--card-modal-background": modalColor(color),
          backgroundColor: "var(--card-modal-background)",
        } as CSSProperties
      }
      onCancel={handleCancel}
      onClose={handleNativeClose}
      onClick={handleBackdropClick}
    >
      <div className="card-modal-content">
        <div className="card-modal-header">
          <h2 id="card-modal-title" className="card-modal-title">
            {title}
          </h2>
          <button
            type="button"
            className="card-modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
};

export default CardModal;
