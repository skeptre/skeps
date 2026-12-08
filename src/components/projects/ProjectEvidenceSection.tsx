import type { ProjectMediaItem } from "@/types/project-media";

import ProjectMediaGallery from "./ProjectMediaGallery";

export default function ProjectEvidenceSection({
  media,
  headingId,
  title = "Architecture & Engineering Evidence",
  subtitle = "Project artifacts, execution results, and technical evidence from the implementation.",
}: {
  media: ProjectMediaItem[];
  headingId: string;
  title?: string;
  subtitle?: string;
}) {
  if (media.length === 0) return null;

  return (
    <section className="evidence" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      <p>{subtitle}</p>
      <ProjectMediaGallery items={media} />
    </section>
  );
}
