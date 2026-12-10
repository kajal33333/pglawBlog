import type { Metadata } from "next";
import BciDisclaimerModal from "@/components/BciDisclaimerModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { AttorneysContent } from "@/components/InnerPageContent";

export const metadata: Metadata = { title: "Legal Team", description: "Meet the legal professionals at PG Law Offices." };
export default function AttorneysPage() { return <><BciDisclaimerModal/><Navbar/><main><PageHero eyebrow="People & practice" title="Legal Team" subtitle="Experienced professionals dedicated to your success" image="/images/res-1.jpg"/><AttorneysContent/></main><Footer/></>; }
