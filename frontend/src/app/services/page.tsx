import type { Metadata } from "next";
import BciDisclaimerModal from "@/components/BciDisclaimerModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { ServicesContent } from "@/components/InnerPageContent";

export const metadata: Metadata = { title: "Our Services", description: "Explore legal services and practice areas at PG Law Offices." };
export default function ServicesPage() { return <><BciDisclaimerModal/><Navbar/><main><PageHero eyebrow="Practice & counsel" title="Our Services" subtitle="Comprehensive legal solutions tailored to your needs" image="/images/res-2.jpg"/><ServicesContent/></main><Footer/></>; }
