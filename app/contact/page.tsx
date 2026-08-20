import type { Metadata } from "next";
import { ArrowUpRight, HelpCircle, Mail, MessageCircle } from "lucide-react";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = { title:"Contact HueMousse", description:"Contact the HueMousse team about support, partnerships, press and privacy." };

const contacts=[
  {icon:MessageCircle,label:"General & partnerships",address:"hello@huemousse.com",copy:"Questions, collaborations, press and everything in between."},
  {icon:HelpCircle,label:"Product support",address:"support@huemousse.com",copy:"Help with your account, wardrobe, palettes or the HueMousse app."},
  {icon:Mail,label:"Privacy",address:"privacy@huemousse.com",copy:"Data requests, privacy questions or account deletion enquiries."},
];

export default function ContactPage(){return <SubpageLayout eyebrow="LET’S TALK" title="We’d love to hear from you." intro="Whether you have a thoughtful question, a bright idea or simply want to say hello, there is a place for your note.">
  <section className="contact-grid container">{contacts.map(({icon:Icon,label,address,copy})=><article key={address}><div className="contact-icon"><Icon/></div><span>{label}</span><h2>{address}</h2><p>{copy}</p><a href={`mailto:${address}`}>Write to us <ArrowUpRight/></a></article>)}</section>
  <section className="contact-note container"><div><span>RESPONSE TIMES</span><h2>A real note,<br/>from a real person.</h2></div><div><p>We aim to reply within three working days. Account and privacy requests may take a little longer where we need to verify your identity.</p><p>Please never send passwords, payment card details or other sensitive information by email.</p></div></section>
  </SubpageLayout>}
