"use client";

import Image from "next/image";
import {
  ArrowRight,
  BadgePercent,
  Clock3,
  Flame,
  MapPin,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";

const GOFOOD_LINKS = [
  {
    label: "Kebon Kacang",
    href: "https://gofood.co.id/en/jakarta/restaurant/ayam-penyet-cabe-ijo-aa-sipit-jl-kebon-kacang-9-7ce3bdf9-27b4-42b5-86d9-5208b63e7d1f",
  },
  {
    label: "Tenaga Listrik",
    href: "https://gofood.co.id/en/jakarta/restaurant/ayam-penyet-cabe-ijo-aa-sipit-jl-tenaga-listrik-1-rt14-rw16-afe08519-3c66-43fd-90b0-26cca44831b0",
  },
];

const PROMO_PACKAGES = [
  {
    name: "Paket Hemat Ijo",
    price: "20k",
    description: "Nasi, ayam paha, lalapan segar, dan sambal ijo ulek.",
    image: "/images/nasi_ayam_paha.png",
    tag: "Best Value",
  },
  {
    name: "Paket Komplit",
    price: "25k",
    description: "Ayam paha, tahu, tempe, nasi hangat, dan sambal khas.",
    image: "/images/nasi_paha_tahu_tempe.png",
    tag: "Favorit",
  },
];

export default function PromoSection() {
  return (
    <section
      id="promo"
      className="relative overflow-hidden bg-[#143f2c] py-14 text-white sm:py-16 lg:py-20"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-[#f6c34a] to-brand-green-light" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(135deg,#ffffff_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-[#ffe18a] ring-1 ring-white/15">
            <BadgePercent size={15} />
            Promo Spesial Hari Ini
          </span>

          <h2 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Makan puas mulai dari{" "}
            <span className="text-[#ffe18a]">20 ribuan</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/78 sm:text-base">
            Pilih paket favorit AA Sipit untuk makan siang, makan malam, atau
            pesanan rame-rame. Sambal ijo tetap diulek segar agar pedasnya
            nendang sampai suapan terakhir.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 text-sm font-semibold text-white/90 sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-3 ring-1 ring-white/10">
              <Clock3 size={17} className="text-[#ffe18a]" />
              08.00 - 23.00
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-3 ring-1 ring-white/10">
              <Flame size={17} className="text-brand-red" />
              Sambal segar
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-3 ring-1 ring-white/10">
              <MapPin size={17} className="text-[#80e0a3]" />
              Jakarta Pusat
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {GOFOOD_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-brand-green shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-cream"
              >
                <ShoppingBag size={17} />
                GoFood {link.label}
              </a>
            ))}
          </div>

          <a
            href="https://wa.me/6285706283725"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-black text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#20ba5a] sm:w-auto"
          >
            <MessageCircle size={17} />
            Pesan via WhatsApp
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROMO_PACKAGES.map((item) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-brand-red px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
                    {item.tag}
                  </span>
                </div>

                <div className="flex min-h-48 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-black leading-snug text-brand-green">
                        {item.name}
                      </h3>
                      <div className="shrink-0 rounded-xl bg-brand-green-light px-3 py-2 text-right">
                        <span className="block text-[10px] font-black uppercase leading-none text-brand-red">
                          Rp
                        </span>
                        <span className="text-xl font-black leading-none text-brand-red">
                          {item.price}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Stok harian terbatas
                    </span>
                    <Flame size={18} className="text-brand-red" />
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
