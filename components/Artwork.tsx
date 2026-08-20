"use client";
import Image from "next/image";
import { useState } from "react";

export default function Artwork({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return <div className={`artwork ${className}`}>{!failed && <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 52vw" className="art-image" onError={() => setFailed(true)} priority={src.includes("hero")} />}{failed && <div className="art-placeholder" aria-label={`${alt} placeholder`}><span>{src.split("/").pop()}</span><small>Artwork coming soon</small></div>}</div>;
}
