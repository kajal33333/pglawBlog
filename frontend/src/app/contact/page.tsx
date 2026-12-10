import type { Metadata } from "next";
import BciDisclaimerModal from "@/components/BciDisclaimerModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { ContactContent } from "@/components/InnerPageContent";

export const metadata: Metadata = { title: "Contact", description: "Contact PG Law Offices in Noida and New Delhi." };
export default function ContactPage() { return <><BciDisclaimerModal/><Navbar/><main><PageHero eyebrow="Noida · New Delhi" title="Contact Us" subtitle="Ready to discuss your legal needs with our experienced team" image="/images/hero-original.jpg"/><ContactContent/></main><Footer/></>; }
