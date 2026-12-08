"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { lockBodyScroll } from "@/lib/lock-body-scroll";
import type { ProjectMediaItem } from "@/types/project-media";

export default function ProjectMediaModal({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: ProjectMediaItem[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const item = items[index];
  const itemCount = items.length;
  const hasPrev = index > 0;
  const hasNext = index < itemCount - 1;

  useEffect(() => {
    if (!mounted) return;
    const unlock = lockBodyScroll();
    closeRef.current?.focus({ preventScroll: true });
    return unlock;
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowLeft" && index > 0) { onNavigate(index - 1); return; }
      if (e.key === "ArrowRight" && index < itemCount - 1) { onNavigate(index + 1); return; }
      if (e.key === "Tab") {
        const overlay = overlayRef.current;
        if (!overlay) return;
        const focusable = Array.from(
          overlay.querySelectorAll<HTMLElement>(
            "button:not([disabled]), [href], [tabindex]:not([tabindex=\"-1\"])"
          )
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mounted, onClose, onNavigate, index, itemCount]);

  if (!item || !mounted) return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-media-modal-title"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="modal-in">
        <div className="modal-bar">
          <div>
            <h2 id="project-media-modal-title">{item.title}</h2>
            <p>{item.description}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="btn" aria-label="Close image viewer">
            Close
          </button>
        </div>

        <div className="modal-img">
          <Image src={item.image} alt={item.description} fill className="object-contain" sizes="100vw" priority />
        </div>

        <div className="modal-foot">
          <span>
            {index + 1} / {items.length}
          </span>
          <div>
            <button type="button" onClick={() => onNavigate(index - 1)} disabled={!hasPrev} className="btn" aria-label="Previous image">
              ← Prev
            </button>
            <button type="button" onClick={() => onNavigate(index + 1)} disabled={!hasNext} className="btn" aria-label="Next image">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
