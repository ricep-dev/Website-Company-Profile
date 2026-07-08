"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (tab: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(tab);
    setIsOpen(false);
  };

  const handlePromoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab("home");
    setIsOpen(false);

    window.setTimeout(() => {
      document.getElementById("promo")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  return (
    <nav className="bg-white border-b border-gray-100 shadow-xs sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Left: Logo */}
          <div
            onClick={(e) => handleNavClick("home", e)}
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center border-2 border-brand-green-light">
              <Image
                src="/images/logo.png"
                alt="Logo Ayam Penyet Cabe Ijo AA Sipit"
                width={48}
                height={48}
                priority
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <span className="font-extrabold text-sm sm:text-base md:text-lg tracking-wider text-brand-green font-sans leading-none max-w-[200px] sm:max-w-none">
              AYAM PENYET CABE IJO AA SIPIT
            </span>
          </div>

          {/* Center: Desktop Nav Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <a
              href="#"
              onClick={(e) => handleNavClick("home", e)}
              className={`font-semibold text-sm transition-colors py-2 relative ${activeTab === "home"
                  ? "text-brand-green after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-brand-green after:rounded-full"
                  : "text-gray-500 hover:text-brand-green"
                }`}
            >
              Home
            </a>
            <a
              href="#"
              onClick={(e) => handleNavClick("menu", e)}
              className={`font-semibold text-sm transition-colors py-2 relative ${activeTab === "menu"
                  ? "text-brand-green after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-brand-green after:rounded-full"
                  : "text-gray-500 hover:text-brand-green"
                }`}
            >
              Menu
            </a>
            <a
              href="#"
              onClick={handlePromoClick}
              className="text-gray-500 hover:text-brand-green font-semibold text-sm transition-colors"
            >
              Promo
            </a>
            <a
              href="#"
              onClick={(e) => handleNavClick("location", e)}
              className={`font-semibold text-sm transition-colors py-2 relative ${activeTab === "location"
                  ? "text-brand-green after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-brand-green after:rounded-full"
                  : "text-gray-500 hover:text-brand-green"
                }`}
            >
              Location
            </a>
          </div>

          {/* Right: Desktop CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={(e) => handleNavClick("menu", e)}
              className="bg-brand-green hover:bg-[#0f4b2a] text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-xs transition-all transform hover:scale-102 cursor-pointer"
            >
              Order Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-brand-green hover:bg-gray-50 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-2 shadow-lg animate-in slide-in-from-top duration-200">
          <a
            href="#"
            onClick={(e) => handleNavClick("home", e)}
            className={`block px-3 py-2 rounded-md text-base font-semibold ${activeTab === "home"
                ? "text-brand-green bg-brand-green-light"
                : "text-gray-600 hover:text-brand-green hover:bg-brand-green-light/30"
              }`}
          >
            Home
          </a>
          <a
            href="#"
            onClick={(e) => handleNavClick("menu", e)}
            className={`block px-3 py-2 rounded-md text-base font-semibold ${activeTab === "menu"
                ? "text-brand-green bg-brand-green-light"
                : "text-gray-600 hover:text-brand-green hover:bg-brand-green-light/30"
              }`}
          >
            Menu
          </a>
          <a
            href="#"
            onClick={handlePromoClick}
            className="block px-3 py-2 rounded-md text-base font-semibold text-gray-600 hover:text-brand-green hover:bg-brand-green-light/30"
          >
            Promo
          </a>
          <a
            href="#"
            onClick={(e) => handleNavClick("location", e)}
            className={`block px-3 py-2 rounded-md text-base font-semibold ${activeTab === "location"
                ? "text-brand-green bg-brand-green-light"
                : "text-gray-600 hover:text-brand-green hover:bg-brand-green-light/30"
              }`}
          >
            Location
          </a>
          <div className="pt-4 pb-2 border-t border-gray-100">
            <button
              onClick={(e) => handleNavClick("menu", e)}
              className="w-full bg-brand-green hover:bg-[#0f4b2a] text-white py-3 rounded-full font-bold text-base transition-colors shadow-xs cursor-pointer"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
