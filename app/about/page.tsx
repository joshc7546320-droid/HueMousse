import type { Metadata } from "next";
import { Camera, CloudSun, Heart, Palette } from "lucide-react";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = { title:"About HueMousse — Style, Considered", description:"Meet HueMousse, the personal colour, wardrobe and outfit styling app designed to make getting dressed feel easier." };

const pillars=[
  {icon:Palette,title:"Colour with context",text:"Build palettes around the colours that flatter you, then understand how those shades work together across a real wardrobe."},
  {icon:Camera,title:"A second opinion",text:"Check a look, sample colours from a photograph and explore combinations with guidance that supports your instinct—not replaces it."},
  {icon:CloudSun,title:"Made for real days",text:"Bring together your wardrobe, plans and weather to find outfits that feel right for where you are and what you are doing."},
  {icon:Heart,title:"Inspiration, shared",text:"Save ideas you love, discover how other people wear colour and share looks with a thoughtful style community."},
];

export default function AboutPage(){return <SubpageLayout eyebrow="OUR POINT OF VIEW" title="Style should feel like you." intro="HueMousse brings colour, clothes and confidence into one calm, considered place—so getting dressed becomes less about rules and more about self-expression.">
  <section className="story container"><div className="story-kicker">Why HueMousse</div><div><h2>A wardrobe is personal.<br/><em>Styling should be too.</em></h2><p>Most style advice begins with trends. We begin with you: the colours you are drawn to, the pieces you already own, the life you actually lead and the way you want to feel.</p><p>HueMousse is being created as a personal styling companion for everyday decisions. It helps you see new possibilities in familiar clothes, understand colour more intuitively and build a wardrobe that feels coherent without becoming predictable.</p></div></section>
  <section className="about-pillars"><div className="container"><div className="section-heading"><span>THE HUEMOUSSE APPROACH</span><h2>Considered at every step.</h2></div><div className="pillar-grid">{pillars.map(({icon:Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="belief container"><p>Our belief</p><blockquote>“The best style technology does not tell you who to be. It helps you recognise what already feels like you.”</blockquote><a className="text-link" href="/#top">Join the waitlist <span>→</span></a></section>
  </SubpageLayout>}
