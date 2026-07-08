"use client";

import { useState } from "react";
import Image from "next/image";
import { Drumstick, Beef, Egg, GlassWater, Cookie, ShoppingBag, Plus } from "lucide-react";

// Menu items data matching the mockup layout and images
const ALL_MENU_ITEMS = [
  {
    id: "1",
    name: "Ayam Penyet Cabe Ijo",
    price: "18k",
    description: "Ayam goreng empuk dipenyet dengan sambal ijo khas AA Sipit yang gurih dan pedas mantap.",
    image: "/images/ayam_penyet.png",
    category: "Ayam",
    ribbon: "BEST SELLER",
    ribbonColor: "red",
    badge: "UBL 5",
  },
  {
    id: "2",
    name: "Ayam Paha",
    price: "18k",
    description: "Paha ayam goreng gurih bumbu rempah dengan lalapan segar dan sambal pedas.",
    image: "/images/ayam_paha.png",
    category: "Ayam",
    badge: "UBL 3",
  },
  {
    id: "3",
    name: "Nasi + Telor Dadar",
    price: "12k",
    description: "Nasi hangat dengan telur dadar krispi, tahu, tempe, ikan asin dan sambal ijo.",
    image: "/images/nasi_telor_dadar.png",
    category: "Lauk Pauk",
    ribbon: "MUST TRY",
    ribbonColor: "green",
    badge: "UBL 1",
    outlineButton: true,
  },
  {
    id: "4",
    name: "Teh Pucuk",
    price: "5k",
    description: "Teh melati manis kemasan yang segar, sangat pas untuk menemani hidangan pedas.",
    image: "/images/teh_pucuk.png",
    category: "Minuman",
  },
  {
    id: "5",
    name: "Nasi + Ayam Paha",
    price: "20k",
    description: "Nasi goreng lezat disajikan dengan paha ayam goreng empuk dan telur dadar/ceplok.",
    image: "/images/nasi_ayam_paha.png",
    category: "Ayam",
  },
  {
    id: "6",
    name: "Nasi + Ayam Dada",
    price: "21k",
    description: "Satu porsi nasi hangat dengan ayam dada goreng renyah dan sambal ijo ulek segar.",
    image: "/images/nasi_ayam_dada.png",
    category: "Ayam",
  },
  {
    id: "7",
    name: "Nasi + Ayam Paha + Tahu + Tempe",
    price: "25k",
    description: "Paket kenyang lengkap dengan nasi, paha ayam goreng, tahu, tempe, dan sambal ijo.",
    image: "/images/nasi_paha_tahu_tempe.png",
    category: "Ayam",
  },
  {
    id: "8",
    name: "Air Mineral",
    price: "5k",
    description: "Air mineral kemasan botol dingin atau suhu ruang untuk menyegarkan tenggorokan.",
    image: "/images/air_mineral.png",
    category: "Minuman",
  },
  // Additional items for bebek and camilan categories to enable filtering
  {
    id: "9",
    name: "Bebek Penyet Cabe Ijo",
    price: "28k",
    description: "Bebek goreng empuk dengan bumbu meresap, disiram sambal ijo khas AA Sipit.",
    image: "/images/ayam_penyet.png", // reuse for visual mockup
    category: "Bebek",
    ribbon: "BEST SELLER",
    ribbonColor: "red",
    badge: "UBL 4",
  },
  {
    id: "10",
    name: "Bebek Goreng Kremes",
    price: "27k",
    description: "Bebek goreng renyah ditaburi kremesan gurih dengan lalapan dan sambal ijo.",
    image: "/images/ayam_paha.png",
    category: "Bebek",
  },
  {
    id: "11",
    name: "Kerupuk Kaleng",
    price: "2k",
    description: "Kerupuk putih renyah pelengkap makan ayam penyet agar lebih nikmat.",
    image: "/images/nasi_telor_dadar.png",
    category: "Camilan",
  },
  {
    id: "12",
    name: "Pisang Goreng Keju",
    price: "10k",
    description: "Pisang goreng manis ditaburi keju parut dan susu kental manis cokelat.",
    image: "/images/nasi_ayam_paha.png",
    category: "Camilan",
  }
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Ayam");
  const [cartCount, setCartCount] = useState(1); // starts with 1 item as shown in the red cart badge in the mockup

  // Categories list
  const categories = [
    { id: "Ayam", name: "Ayam", icon: Drumstick, count: 13 },
    { id: "Bebek", name: "Bebek", icon: Beef, count: 5 },
    { id: "Lauk Pauk", name: "Lauk Pauk", icon: Egg, count: 8 },
    { id: "Minuman", name: "Minuman", icon: GlassWater, count: 6 },
    { id: "Camilan", name: "Camilan", icon: Cookie, count: 4 },
  ];

  // If activeCategory is "Ayam", we display the original 8 items shown in the mockup
  // If activeCategory is other, we filter items that belong to that category
  const filteredItems =
    activeCategory === "Ayam"
      ? ALL_MENU_ITEMS.filter((item) => ["1", "2", "3", "4", "5", "6", "7", "8"].includes(item.id))
      : ALL_MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAddToOrder = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <section className="w-full max-w-7xl mx-auto flex-grow px-3 py-8 pb-24 sm:px-6 sm:py-12 lg:px-8">
      {/* Menu Header */}
      <div className="mb-6 text-left sm:mb-10">
        <h1 className="text-3xl font-extrabold text-brand-green tracking-tight font-sans sm:text-4xl md:text-5xl">
          Menu Lengkap
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:mt-3 sm:text-base md:text-lg">
          Nikmati kelezatan ayam penyet dengan sambal ijo khas AA Sipit yang
          legendanya pas, gurihnya nendang!
        </p>
      </div>

      <div className="flex flex-col gap-5 lg:flex-row lg:gap-8 lg:items-start">
        {/* Left Sidebar: Categories */}
        <div className="sticky top-0 z-20 -mx-3 w-[calc(100%+1.5rem)] flex-shrink-0 self-start bg-brand-cream/95 px-3 py-3 backdrop-blur-sm sm:static sm:mx-0 sm:w-full sm:bg-white sm:px-0 sm:py-0 sm:backdrop-blur-none lg:sticky lg:top-24 lg:w-64 lg:rounded-2xl">
          <h2 className="text-lg font-bold text-gray-800 mb-4 hidden md:block">
            Kategori
          </h2>
          
          {/* Horizontal scroll on mobile, vertical list on desktop */}
          <div className="no-scrollbar flex w-full snap-x gap-2 overflow-x-auto scroll-smooth pb-1 md:flex-col md:gap-3 md:overflow-visible md:pb-0">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex min-w-max flex-shrink-0 snap-start items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer sm:gap-3 sm:px-4 sm:py-3 sm:text-sm md:w-full ${
                    isActive
                      ? "bg-brand-green-light text-brand-green border-transparent shadow-xs"
                      : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50 hover:text-brand-green"
                  }`}
                >
                  <Icon
                    size={17}
                    className={isActive ? "text-brand-green" : "text-gray-400"}
                  />
                  <span className="mr-auto whitespace-nowrap">{cat.name}</span>
                  <span
                    className={`rounded-full border px-1.5 py-0.5 text-[10px] font-bold transition-colors sm:px-2 sm:text-[11px] ${
                      isActive
                        ? "bg-brand-green text-white border-transparent"
                        : "bg-gray-50 text-gray-400 border-gray-200"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content Area: Menu Grid */}
        <div className="flex-grow w-full">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group flex overflow-hidden rounded-2xl border border-gray-100/80 bg-white shadow-xs transition-all duration-300 hover:shadow-lg sm:flex-col"
              >
                {/* Image Section */}
                <div className="relative aspect-square w-32 shrink-0 overflow-hidden bg-gray-100 sm:aspect-video sm:w-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 128px, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Ribbons (BEST SELLER / MUST TRY) */}
                  {item.ribbon && (
                    <div
                      className={`absolute top-3 left-0 rounded-r-md px-2 py-1 text-[9px] font-black uppercase tracking-wider text-white shadow-xs sm:top-4 sm:px-3 sm:text-[10px] ${
                        item.ribbonColor === "red"
                          ? "bg-brand-red"
                          : "bg-brand-green"
                      }`}
                    >
                      {item.ribbon}
                    </div>
                  )}

                  {/* Rating / Pedas badge bottom-right */}
                  {item.badge && (
                    <div className="absolute bottom-2 right-2 rounded-full border border-brand-green/10 bg-brand-green-light/95 px-2 py-0.5 text-[9px] font-black text-brand-green shadow-xs backdrop-blur-xs sm:bottom-3 sm:right-3 sm:text-[10px]">
                      {item.badge}
                    </div>
                  )}
                </div>

                {/* Body Content */}
                <div className="flex min-w-0 flex-grow flex-col justify-between p-3 sm:h-48 sm:p-5">
                  <div className="min-w-0">
                    <div className="mb-1.5 flex items-start justify-between gap-2 sm:mb-2">
                      <h3 className="line-clamp-2 min-w-0 text-sm font-extrabold leading-snug tracking-tight text-gray-800 transition-colors group-hover:text-brand-green sm:text-base">
                        {item.name}
                      </h3>
                      <div className="flex-shrink-0 text-right">
                        <span className="block text-[10px] font-bold text-brand-red uppercase leading-none">
                          Rp
                        </span>
                        <span className="text-base font-black leading-none text-brand-red sm:text-lg">
                          {item.price.replace("k", "")}
                          <span className="text-sm font-bold lowercase">k</span>
                        </span>
                      </div>
                    </div>
                    <p className="line-clamp-2 text-[11px] leading-relaxed text-gray-500 sm:text-xs">
                      {item.description}
                    </p>
                  </div>

                  {/* Add to order action */}
                  <div className="mt-3 sm:mt-4">
                    {item.outlineButton ? (
                      <button
                        onClick={handleAddToOrder}
                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-brand-green bg-white px-3 py-2 text-[11px] font-extrabold text-brand-green transition-all duration-200 hover:bg-brand-green-light sm:px-4 sm:text-xs"
                      >
                        <Plus size={14} className="stroke-[3]" />
                        Add to Order
                      </button>
                    ) : (
                      <button
                        onClick={handleAddToOrder}
                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-brand-green px-3 py-2 text-[11px] font-extrabold text-white shadow-xs transition-all duration-200 hover:bg-[#0f4b2a] hover:shadow-md sm:px-4 sm:py-2.5 sm:text-xs"
                      >
                        <Plus size={14} className="stroke-[3]" />
                        Add to Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Order Cart Badge */}
      <button
        onClick={() => alert(`Anda memiliki ${cartCount} item di keranjang belanja.`)}
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-brand-red text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#b81e2b] active:scale-95 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        aria-label="Keranjang belanja"
      >
        <ShoppingBag size={22} className="stroke-[2.5]" />
        
        {/* Active badge */}
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-brand-green text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-bounce">
            {cartCount}
          </span>
        )}
      </button>
    </section>
  );
}
