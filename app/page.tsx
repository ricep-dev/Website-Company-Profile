"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Navbar, { type TabKey } from "@/components/Navbar";
import HomeSection from "@/components/HomeSection";
import MenuSection from "@/components/MenuSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import CartDrawer, { type CartEntry } from "@/components/CartDrawer";
import type { MenuItem } from "@/lib/data";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2200);
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`${item.name} ditambahkan ke keranjang`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const navigateToTab = (tab: TabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex flex-grow flex-col">
        {activeTab === "home" ? (
          <HomeSection
            onNavigateToMenu={() => navigateToTab("menu")}
            onNavigateToLocation={() => navigateToTab("location")}
            onAddToCart={handleAddToCart}
          />
        ) : activeTab === "location" ? (
          <LocationSection />
        ) : (
          <MenuSection
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}
      </main>

      <Footer setActiveTab={setActiveTab} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={() => navigateToTab("menu")}
      />

      {/* Subtle Add-to-Cart Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand-ink px-4 py-2.5 text-xs font-bold text-white shadow-xl sm:bottom-6 sm:left-6 sm:translate-x-0"
          >
            <CheckCircle2 size={15} className="shrink-0 text-[#4ade80]" />
            <span className="whitespace-nowrap">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
