import type { Metadata } from "next";
import BciDisclaimerModal from "@/components/BciDisclaimerModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { ResourcesContent } from "@/components/InnerPageContent";

export const metadata: Metadata = { title: "Legal Resources", description: "Insights, articles, and updates from PG Law Offices." };
export default function ResourcesPage() { return <><BciDisclaimerModal/><Navbar/><main><PageHero eyebrow="Knowledge & perspective" title="Legal Resources" subtitle="Insights, articles, and updates from our legal experts" image="/images/res-3.jpg"/><ResourcesContent/></main><Footer/></>; }
