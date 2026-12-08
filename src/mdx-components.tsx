import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";

// Typography for notes lives in globals.css under .prose; only behaviour is
// customised here: external links open in a new tab.
const components: MDXComponents = {
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
