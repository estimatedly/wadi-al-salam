import type { Metadata } from "next";
import Link from "next/link";
import { ar } from "@/lib/content/ar";
import { en } from "@/lib/content/en";
import { basePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "وادي السلام | Wadi Al-Salam",
  description: ar.pages.home.description,
  alternates: { canonical: "/ar/" },
};

export default function GatePage() {
  const target = `${basePath}/ar/`;
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(target)});`,
        }}
      />
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <div className="gate">
        <Link href="/ar/" lang="ar" dir="rtl">
          <p className="kicker" style={{ color: "#e7c98a" }}>
            {ar.gate.kicker}
          </p>
          <h1 style={{ fontFamily: "var(--font-naskh), serif" }}>{ar.gate.title}</h1>
          <p style={{ fontFamily: "var(--font-naskh), serif", maxWidth: "32rem" }}>{ar.gate.body}</p>
          <span className="ui" style={{ marginTop: "1rem" }}>
            {ar.gate.enter}
          </span>
        </Link>
        <Link href="/en/" lang="en" dir="ltr">
          <p className="kicker">{en.gate.kicker}</p>
          <h1 style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>{en.gate.title}</h1>
          <p style={{ fontFamily: "var(--font-source), Georgia, serif", maxWidth: "32rem" }}>{en.gate.body}</p>
          <span className="ui" style={{ marginTop: "1rem" }}>
            {en.gate.enter}
          </span>
        </Link>
      </div>
    </>
  );
}
