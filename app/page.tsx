import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureSection from "@/components/FeatureSection";
import WaitlistBanner from "@/components/WaitlistBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return <main><div className="hero-shell"><Header /><Hero /></div><FeatureSection /><WaitlistBanner /><Footer /></main>;
}
