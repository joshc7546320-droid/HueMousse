import type { ReactNode } from "react";
import SubpageLayout from "./SubpageLayout";

export default function LegalLayout({ title, summary, children }: { title:string; summary:string; children:ReactNode }) {
  return <SubpageLayout eyebrow="THE DETAILS, CONSIDERED" title={title} intro={summary} compact>
    <section className="legal-wrap container"><aside className="legal-aside"><span>Last updated</span><strong>20 August 2026</strong><p>Questions about this page?</p><a href="mailto:privacy@huemousse.com">privacy@huemousse.com</a></aside><article className="legal-copy">{children}</article></section>
  </SubpageLayout>;
}
