"use client";

import { useEffect, useRef, useState } from "react";

type Props = { email: string; className?: string };

export default function CopyEmailButton({ email, className }: Props) {
  const [copied, setCopied] = useState(false);
  const fallbackRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function flash() {
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  function selectFallback() {
    const node = fallbackRef.current;
    if (!node) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(node);
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  function handleClick() {
    if (!navigator.clipboard?.writeText) {
      selectFallback();
      return;
    }
    navigator.clipboard.writeText(email).then(flash, selectFallback);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={className ? `plain-btn ${className}` : "plain-btn"}
      >
        {copied ? "Copied" : "Copy email"}
      </button>
      <span ref={fallbackRef} className="sr-only select-text">
        {email}
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}
