"use client";

import Image from "next/image";
import {
  ArrowRight,
  BadgePercent,
  Clock3,
  Flame,
  MapPin,
  MessageCircle,
  Plus,
  ShoppingBag,
} from "lucide-react";
import {
  BRAND_INFO,
  BRANCHES,
  MENU_ITEMS,
  PROMO_PACKAGES,
  type MenuItem,
} from "@/lib/data";

interface PromoSectionProps {
  onAddToCart?: (item: MenuItem) => void;
}

export default function PromoSection({ onAddToCart }: PromoSectionProps) {
  const handleAddPromo = (menuItemId: string) => {
    const matched = MENU_ITEMS.find((item) => item.id === menuItemId);
    if (matched && onAddToCart) {
      onAddToCart(matched);
    }
  };

  return (
    <section
      id="promo"
      className="relative overflow-hidden bg-brand-green-dark py-14 text-white sm:py-18 lg:py-22"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-gold to-brand-green-light" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(135deg,#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Promo Pitch */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-brand-gold ring-1 ring-white/15">
            <BadgePercent size={15} />
            Promo Paket Hemat
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Makan puas mulai dari{" "}
            <span className="text-brand-gold">20 ribuan</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            Pilih paket favorit AA Sipit untuk makan siang, makan malam, atau
            pesanan rame-rame. Sambal ijo tetap diulek segar agar pedasnya
            nendang sampai suapan terakhir.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 text-xs font-semibold text-white/90 sm:grid-cols-3 sm:text-sm">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
              <Clock3 size={16} className="shrink-0 text-brand-gold" />
              <span>08.00 – 23.00</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
              <Flame size={16} className="shrink-0 text-brand-red" />
              <span>Sambal segar</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
              <MapPin size={16} className="shrink-0 text-[#80e0a3]" />
              <span>Jakarta Pusat</span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {BRANCHES.map((branch) => (
              <a
                key={branch.id}
                href={branch.gofoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-brand-green shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-cream"
              >
                <ShoppingBag size={16} />
                GoFood {branch.shortName}
              </a>
            ))}
          </div>

          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-extrabold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#20ba5a] sm:w-auto"
          >
            <MessageCircle size={17} />
            Pesan Rame-Rame via WhatsApp
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Right Promo Cards */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PROMO_PACKAGES.map((promo) => (
              <article
                key={promo.id}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white text-brand-ink shadow-2xl ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream">
                  <Image
                    src={promo.image}
                    alt={promo.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-brand-red px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
                    {promo.tag}
                  </span>
                </div>

                <div className="flex flex-grow flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-black leading-snug text-brand-green">
                        {promo.name}
                      </h3>
                      <div className="shrink-0 rounded-xl bg-brand-green-light px-3 py-1.5 text-right">
                        <span className="block text-[10px] font-black uppercase leading-none text-brand-red">
                          Rp
                        </span>
                        <span className="text-lg font-black leading-none text-brand-red">
                          {promo.priceLabel}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      {promo.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    {onAddToCart ? (
                      <button
                        type="button"
                        onClick={() => handleAddPromo(promo.menuItemId)}
                        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-brand-green-dark"
                      >
                        <Plus size={15} />
                        Tambah ke Pesanan
                      </button>
                    ) : (
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-400">
                        <span>Stok harian terbatas</span>
                        <Flame size={17} className="text-brand-red" />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
