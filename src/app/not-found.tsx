import Link from "next/link";

import BackLink from "@/components/ui/BackLink";

export default function NotFound() {
  return (
    <main id="main" className="wrap">
      <BackLink />

      <div className="page-head">
        <p className="sub mono">404</p>
        <h1 className="h1">Page not found.</h1>
        <p className="lede">This route doesn&apos;t exist. Head back home.</p>
        <p>
          <Link href="/" className="label">
            Back home →
          </Link>
        </p>
      </div>
    </main>
  );
}
