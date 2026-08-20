import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function SubpageLayout({ eyebrow, title, intro, children, compact=false }: { eyebrow:string; title:string; intro:string; children:ReactNode; compact?:boolean }) {
  return <main className={`subpage ${compact ? "subpage-compact" : ""}`}>
    <div className="subpage-wash"><Header/><section className="subpage-hero container"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{intro}</p></section></div>
    {children}
    <Footer/>
  </main>;
}
