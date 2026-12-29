"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Drumstick,
  Beef,
  Egg,
  GlassWater,
  Cookie,
  ShoppingBag,
  Plus,
  Minus,
  Search,
  X,
  LayoutGrid,
} from "lucide-react";
import { MENU_ITEMS, formatRupiah, type MenuItem } from "@/lib/data";
import type { CartEntry } from "./CartDrawer";

type CategoryFilter =
  | "Semua"
  | "Ayam"
  | "Bebek"
  | "Lauk Pauk"
  | "Minuman"
  | "Camilan";

interface MenuSectionProps {
  cart: CartEntry[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
}

export default function MenuSection({
  cart,
  onAddToCart,
  onUpdateQty,
  onOpenCart,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => [
      {
        id: "Semua" as const,
        name: "Semua Menu",
        icon: LayoutGrid,
        count: MENU_ITEMS.length,
      },
      {
        id: "Ayam" as const,
        name: "Ayam",
        icon: Drumstick,
        count: MENU_ITEMS.filter((i) => i.category === "Ayam").length,
      },
      {
        id: "Bebek" as const,
        name: "Bebek",
        icon: Beef,
        count: MENU_ITEMS.filter((i) => i.category === "Bebek").length,
      },
      {
        id: "Lauk Pauk" as const,
        name: "Lauk Pauk",
        icon: Egg,
        count: MENU_ITEMS.filter((i) => i.category === "Lauk Pauk").length,
      },
      {
        id: "Minuman" as const,
        name: "Minuman",
        icon: GlassWater,
        count: MENU_ITEMS.filter((i) => i.category === "Minuman").length,
      },
      {
        id: "Camilan" as const,
        name: "Camilan",
        icon: Cookie,
        count: MENU_ITEMS.filter((i) => i.category === "Camilan").length,
      },
    ],
    []
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, entry) => sum + entry.item.priceValue * entry.quantity,
    0
  );

  const getItemQuantity = (itemId: string) => {
    return cart.find((entry) => entry.item.id === itemId)?.quantity ?? 0;
  };

  return (
    <section className="mx-auto w-full max-w-7xl flex-grow px-4 py-8 pb-28 sm:px-6 sm:py-12 lg:px-8">
      {/* Header + Search */}
      <div className="mb-6 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-light px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-green">
            Daftar Menu & Harga
          </span>
          <h1 className="mt-2.5 text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl">
            Menu Lengkap{" "}
            <span className="text-brand-green">AA Sipit</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Pilih menu favoritmu dan tambahkan ke pesanan untuk dikirim
            langsung lewat WhatsApp atau pesan via GoFood.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari menu, sambal, minuman..."
            aria-label="Cari menu"
            className="h-11 w-full rounded-2xl border border-emerald-950/15 bg-white pl-10 pr-10 text-sm text-brand-ink shadow-xs placeholder:text-gray-400 focus:border-brand-green focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        {/* Category Filter Bar */}
        <aside className="sticky top-16 z-30 -mx-4 border-b border-emerald-950/10 bg-brand-cream/95 px-4 py-3 backdrop-blur-md sm:top-20 sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:w-64 lg:shrink-0 lg:rounded-3xl lg:border lg:bg-white lg:p-4 lg:shadow-xs">
          <h2 className="mb-3 hidden px-2 text-xs font-black uppercase tracking-widest text-gray-400 lg:block">
            Kategori Menu
          </h2>

          <div className="no-scrollbar flex w-full snap-x gap-2 overflow-x-auto scroll-smooth lg:flex-col lg:gap-1.5 lg:overflow-visible">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex min-w-max shrink-0 snap-start cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm lg:w-full ${
                    isActive
                      ? "border-brand-green bg-brand-green text-white shadow-xs"
                      : "border-emerald-950/10 bg-white text-gray-600 hover:border-brand-green/30 hover:bg-brand-green-light/40 hover:text-brand-green lg:border-transparent"
                  }`}
                >
                  <Icon
                    size={16}
                    className={isActive ? "text-white" : "text-gray-400"}
                  />
                  <span className="mr-auto whitespace-nowrap">{cat.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Menu Grid */}
        <div className="w-full flex-grow">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-emerald-950/10 bg-white px-6 py-16 text-center">
              <Search size={28} className="mb-3 text-gray-300" />
              <h3 className="text-base font-extrabold text-brand-ink">
                Menu tidak ditemukan
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Coba kata kunci lain atau pilih kategori &ldquo;Semua Menu&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("Semua");
                }}
                className="mt-4 cursor-pointer rounded-full bg-brand-green-light px-5 py-2 text-xs font-bold text-brand-green hover:bg-brand-green hover:text-white"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {filteredItems.map((item) => {
                const qty = getItemQuantity(item.id);

                return (
                  <article
                    key={item.id}
                    className="group flex overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:flex-col"
                  >
                    {/* Image */}
                    <div className="relative aspect-square w-28 shrink-0 overflow-hidden bg-brand-cream sm:aspect-[16/10] sm:w-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 112px, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {item.ribbon && (
                        <span
                          className={`absolute left-0 top-2.5 rounded-r-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white shadow-xs sm:top-3 sm:px-3 sm:py-1 sm:text-[10px] ${
                            item.ribbonColor === "red"
                              ? "bg-brand-red"
                              : "bg-brand-green"
                          }`}
                        >
                          {item.ribbon}
                        </span>
                      )}

                      {item.spiceTag && (
                        <span className="absolute bottom-2 right-2 hidden rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-brand-green shadow-xs backdrop-blur-xs sm:inline-block">
                          {item.spiceTag}
                        </span>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="flex min-w-0 flex-grow flex-col justify-between p-3.5 sm:p-5">
                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-brand-ink transition-colors group-hover:text-brand-green sm:text-base">
                            {item.name}
                          </h3>
                          <span className="shrink-0 rounded-lg bg-brand-green-light px-2 py-1 text-xs font-black text-brand-red sm:px-2.5">
                            Rp {item.priceLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-gray-500 sm:text-xs">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-3 sm:mt-4">
                        {qty > 0 ? (
                          <div className="flex min-h-10 items-center justify-between rounded-xl border border-brand-green/30 bg-brand-green-light/60 px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Kurangi ${item.name}`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-brand-green shadow-xs transition-colors hover:bg-brand-green hover:text-white"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-xs font-black text-brand-green sm:text-sm">
                              {qty} di keranjang
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Tambah ${item.name}`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-brand-green text-white shadow-xs transition-colors hover:bg-brand-green-dark"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-brand-green px-3 py-2 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-brand-green-dark hover:shadow-md"
                          >
                            <Plus size={14} className="stroke-[3]" />
                            Tambah ke Pesanan
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Floating Summary Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-md sm:left-auto sm:right-6">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl bg-brand-green-dark px-5 py-3.5 text-white shadow-2xl ring-1 ring-white/15 transition-transform hover:-translate-y-0.5 hover:bg-brand-green"
          >
            <div className="flex items-center gap-3 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red text-xs font-black text-white">
                {totalItems}
              </span>
              <div>
                <span className="block text-[11px] font-semibold text-white/75">
                  Total Pesanan
                </span>
                <span className="text-sm font-black">
                  {formatRupiah(totalPrice)}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-black text-brand-green">
              <ShoppingBag size={14} />
              Lihat Keranjang
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
