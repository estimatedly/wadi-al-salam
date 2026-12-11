import Link from "next/link";
import { ar } from "@/lib/content/ar";
import { en } from "@/lib/content/en";

export default function NotFound() {
  return (
    <div className="gate">
      <div lang="ar" dir="rtl" style={{ padding: "3rem 1.5rem" }}>
        <h1 style={{ fontFamily: "var(--font-naskh), serif" }}>{ar.notFound.title}</h1>
        <p style={{ fontFamily: "var(--font-naskh), serif" }}>{ar.notFound.body}</p>
        <Link href="/ar/">{ar.notFound.home}</Link>
      </div>
      <div lang="en" dir="ltr" style={{ padding: "3rem 1.5rem" }}>
        <h1 style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>{en.notFound.title}</h1>
        <p style={{ fontFamily: "var(--font-source), Georgia, serif" }}>{en.notFound.body}</p>
        <Link href="/en/">{en.notFound.home}</Link>
      </div>
    </div>
  );
}
