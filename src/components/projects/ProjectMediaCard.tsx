import Image from "next/image";

import type { ProjectMediaItem } from "@/types/project-media";

export type ProjectMediaCardVariant = "hero" | "grid";

export default function ProjectMediaCard({
  item,
  variant,
  onOpen,
  priority = false,
}: {
  item: ProjectMediaItem;
  variant: ProjectMediaCardVariant;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
  priority?: boolean;
}) {
  const sizes =
    variant === "hero"
      ? "(max-width: 768px) 100vw, 680px"
      : "(max-width: 768px) 100vw, 340px";

  return (
    <button type="button" onClick={onOpen} title={item.title} className="media-card">
      <span className="thumb">
        <Image
          src={item.image}
          alt={item.description}
          fill
          className="object-contain object-left-top"
          sizes={sizes}
          loading={priority ? undefined : "lazy"}
          priority={priority}
        />
      </span>
      <span className="cap">
        {item.category ? <i>{item.category}</i> : null}
        <b>{item.title}</b>
        <span>{item.description}</span>
        <i>View artifact →</i>
      </span>
    </button>
  );
}
