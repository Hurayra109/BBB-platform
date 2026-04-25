"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  children,
  pendingText = "Submitting...",
  className = "",
  name,
  value,
  type = "submit",
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type={type}
      name={name}
      value={value}
      disabled={pending}
      className={`${className} ${
        pending ? "cursor-not-allowed opacity-70" : ""
      }`}
    >
      {pending ? pendingText : children}
    </button>
  );
}