import type { Metadata } from "next";
import BciDisclaimerModal from "@/components/BciDisclaimerModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { AboutContent } from "@/components/InnerPageContent";

export const metadata: Metadata = { title: "About", description: "Learn about PG Law Offices, its philosophy, founder, and journey." };
export default function AboutPage() { return <><BciDisclaimerModal/><Navbar/><main><PageHero eyebrow="The firm" title="About PG Law Offices" subtitle="Delivering outcomes that matter — with integrity and foresight" image="/images/hero-original.jpg"/><AboutContent/></main><Footer/></>; }
