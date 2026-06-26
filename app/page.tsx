"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HomeSection from "@/components/HomeSection";
import MenuSection from "@/components/MenuSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === "home" ? (
        <HomeSection onNavigateToMenu={() => setActiveTab("menu")} />
      ) : activeTab === "location" ? (
        <LocationSection />
      ) : (
        <MenuSection />
      )}
      <Footer setActiveTab={setActiveTab} />
    </>
  );
}