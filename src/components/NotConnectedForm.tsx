"use client";

import { useState, type FormEvent, type ReactNode } from "react";

/**
 * A form that validates in the browser but is not yet wired to a backend.
 * On submit it tells the visitor plainly instead of pretending to send.
 * Replace `onSubmit` with a Server Action or API call when one exists.
 */
export default function NotConnectedForm({
  className,
  children,
  message,
  noteClassName = "form-note",
}: {
  className?: string;
  children: ReactNode;
  message: string;
  noteClassName?: string;
}) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <>
      <form className={className} onSubmit={onSubmit}>
        {children}
      </form>
      <p className={noteClassName} role="status" aria-live="polite">
        {sent ? message : ""}
      </p>
    </>
  );
}
