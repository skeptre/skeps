import Link from "next/link";

type Props = { href?: string; label?: string };

export default function BackLink({ href = "/", label = "Home" }: Props) {
  return (
    <Link href={href} className="crumb">
      ← {label}
    </Link>
  );
}
