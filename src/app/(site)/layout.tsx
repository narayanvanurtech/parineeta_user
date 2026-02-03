
"use client";

import "../globals.css";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import  Preloader from "@/components/Preloader";
import { Toaster } from "sonner";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading process
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // Adjust timing as needed

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {isLoading ? (
        < Preloader />
      ) : (
        <>
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster/>
        </>
      )}
    </div>
  );
}


