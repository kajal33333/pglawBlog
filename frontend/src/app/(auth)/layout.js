

"use client";

import dynamic from "next/dynamic";
import Banner from "../components/Banner/Banner";
import { usePathname } from "next/navigation";

// Dynamically import Header and Footer
const Header = dynamic(() => import("../components/Header/Header"), {
  ssr: false,
});



export default function RootLayout({ children }) {
    const pathname=usePathname()
  return (
    <>
      <Header />
     
      
      {children}
      
    </>
  );
}

