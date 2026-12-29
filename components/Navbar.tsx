"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag, MessageCircle } from "lucide-react";
import { BRAND_INFO } from "@/lib/data";

export type TabKey = "home" | "menu" | "location";

interface NavbarProps {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (tab: TabKey, e?: React.MouseEvent) => {
    e?.preventDefault();
    setActiveTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePromoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab("home");
    setIsOpen(false);

    window.setTimeout(() => {
      document.getElementById("promo")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const navLinks: { label: string; tab?: TabKey; onClick: (e: React.MouseEvent) => void; active: boolean }[] = [
    {
      label: "Beranda",
      tab: "home",
      onClick: (e) => handleNavClick("home", e),
      active: activeTab === "home",
    },
    {
      label: "Menu",
      tab: "menu",
      onClick: (e) => handleNavClick("menu", e),
      active: activeTab === "menu",
    },
    {
      label: "Promo",
      onClick: handlePromoClick,
      active: false,
    },
    {
      label: "Lokasi",
      tab: "location",
      onClick: (e) => handleNavClick("location", e),
      active: activeTab === "location",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-white/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">
          {/* Left: Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="group flex min-w-0 cursor-pointer items-center gap-2.5 text-left sm:gap-3"
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-brand-green/20 bg-brand-cream shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
              <Image
                src="/images/logo.png"
                alt="Logo Ayam Penyet Cabe Ijo AA Sipit"
                width={48}
                height={48}
                priority
                className="h-full w-full scale-110 object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate text-xs font-black uppercase tracking-wider text-brand-green sm:text-sm md:text-base">
                AA Sipit
              </span>
              <span className="block truncate text-[10px] font-semibold text-gray-500 sm:text-xs">
                Ayam Penyet Cabe Ijo
              </span>
            </div>
          </button>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full border border-emerald-950/10 bg-brand-cream/70 p-1.5 md:flex"
          >
            {navLinks.map((item) => (
              <a
                key={item.label}
                href="#"
                onClick={item.onClick}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  item.active
                    ? "bg-brand-green text-white shadow-xs"
                    : "text-gray-600 hover:bg-white/80 hover:text-brand-green"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Desktop Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Buka keranjang pesanan"
              className="relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-emerald-950/15 bg-white px-4 text-sm font-bold text-brand-ink transition-all hover:border-brand-green/40 hover:bg-brand-green-light/50"
            >
              <ShoppingBag size={17} className="text-brand-green" />
              <span>Pesanan</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1.5 text-[11px] font-black text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("menu")}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-brand-green px-5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-green-dark hover:shadow-md"
            >
              Pesan Sekarang
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Buka keranjang pesanan"
              className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-emerald-950/10 bg-brand-cream/70 text-brand-green transition-colors hover:bg-brand-green-light"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-brand-red px-1 text-[10px] font-black text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-emerald-950/10 bg-white text-gray-700 transition-colors hover:bg-brand-green-light hover:text-brand-green"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-emerald-950/10 bg-white/95 backdrop-blur-md md:hidden"
          >
            <div className="space-y-1.5 px-4 pb-5 pt-3">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  onClick={item.onClick}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                    item.active
                      ? "bg-brand-green-light text-brand-green"
                      : "text-gray-700 hover:bg-brand-cream hover:text-brand-green"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <span className="h-2 w-2 rounded-full bg-brand-green" />
                  )}
                </a>
              ))}

              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => handleNavClick("menu")}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-brand-green px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-green-dark"
                >
                  Lihat Menu
                </button>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#20ba5a]"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
