import type { Metadata } from "next";
import NewsletterSignup from "@/components/NewsletterSignup";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "One email a week from AI Vault: the week's posts, the vendor prices I checked, and the corrections. Every claim dated. Free, unsubscribe any time.",
  alternates: { canonical: "https://www.aivaultblog.com/newsletter" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AI Vault",
    url: "https://www.aivaultblog.com/newsletter",
    title: "Newsletter | AI Vault",
    description: "One email a week from AI Vault: the week's posts, the vendor prices I checked, and the corrections. Every claim dated. Free, unsubscribe any time.",
  },
};

export default function NewsletterPage() {
  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "4rem 1.5rem",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 800,
            color: "#e2e8f0",
            marginBottom: "1rem",
          }}
        >
          The AI Vault Newsletter
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "1.1rem", lineHeight: 1.7 }}>
          One email a week. What I published, what I checked, and what I got
          wrong. Every price and claim carries the date I read it, because most
          AI tool articles carry none.
        </p>
      </div>

      {/* What you get */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "3rem",
        }}
      >
        {[
          { icon: "📄", title: "The week's posts", desc: "Links to what went up, usually two" },
          { icon: "🔍", title: "What I checked", desc: "Vendor pricing pages read that week" },
          { icon: "✏️", title: "Corrections", desc: "When I get something wrong, you hear it" },
          { icon: "📅", title: "Dated sources", desc: "Every claim says when I read the page" },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              background: "#12121a",
              border: "1px solid #2a2a3d",
              borderRadius: "12px",
              padding: "1.25rem",
            }}
          >
            <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{item.icon}</div>
            <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.3rem" }}>
              {item.title}
            </div>
            <div style={{ color: "#64748b", fontSize: "0.8rem" }}>{item.desc}</div>
          </div>
        ))}
      </div>

      <NewsletterSignup />
    </div>
  );
}
