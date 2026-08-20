import { Instagram, Mail, Music2 } from "lucide-react";

export default function Header() {
  return <header className="site-header container"><a className="wordmark" href="/" aria-label="HueMousse home">HUEMOUSSE</a><nav className="socials" aria-label="Social links"><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a><a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 /></a><a href="mailto:hello@huemousse.com" aria-label="Email HueMousse"><Mail /></a></nav></header>;
}
