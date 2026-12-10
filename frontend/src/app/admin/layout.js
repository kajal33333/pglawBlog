'use client'
import dynamic from 'next/dynamic';
import { useState } from "react";
import Sidebar from "../components/Sidebar";
const Navbar = dynamic(() => import('../components/Navbar'), { ssr: false });



export default function RootLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };
  return (
    
        <div className="flex h-screen">
          <Navbar toggleSidebar={toggleSidebar} />
          <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />
          <main className="h-full flex-1  overflow-auto bg-light-400 px-2 py-2 sm:rounded-[30px] md:mb-7 md:px-2 md:py-2">{children}</main>
        </div>
     
  );
}
