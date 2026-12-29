"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Flame,
  Heart,
  ArrowRight,
  MapPin,
  Clock3,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import { MENU_ITEMS, BRAND_INFO, type MenuItem } from "@/lib/data";
import PromoSection from "./PromoSection";

interface HomeSectionProps {
  onNavigateToMenu: () => void;
  onNavigateToLocation: () => void;
  onAddToCart: (item: MenuItem) => void;
}

const USP_LIST = [
  {
    number: "01",
    title: "Sambal Ulek Segar",
    description:
      "Cabai hijau pilihan diulek segar setiap hari dengan racikan bumbu khas. Pedasnya pas, harum, dan bikin nagih.",
    icon: Flame,
  },
  {
    number: "02",
    title: "Ayam Bumbu Ungkep",
    description:
      "Ayam segar diungkep perlahan dengan rempah nusantara sebelum digoreng sehingga gurihnya meresap sampai ke tulang.",
    icon: Award,
  },
  {
    number: "03",
    title: "Resep Sejak 2010",
    description:
      "Konsistensi cita rasa autentik yang dijaga sejak tahun 2010 demi kepuasan pelanggan setia di Jakarta Pusat.",
    icon: Heart,
  },
];

export default function HomeSection({
  onNavigateToMenu,
  onNavigateToLocation,
  onAddToCart,
}: HomeSectionProps) {
  const featuredItems = MENU_ITEMS.filter((item) => item.featuredOnHome);

  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(19,92,52,0.09),_transparent_52%),linear-gradient(180deg,#ffffff_0%,#faf8f2_100%)] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-6 text-left lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/15 bg-brand-green-light px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-green">
                <Flame size={14} className="text-brand-red" />
                {BRAND_INFO.tagline} • Sejak {BRAND_INFO.since}
              </span>

              <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-brand-ink sm:text-5xl lg:text-[3.5rem]">
                Ingat Pedas,{" "}
                <span className="block text-brand-green">
                  Ingat{" "}
                  <span className="relative inline-block text-brand-red">
                    AA Sipit!
                    <span className="absolute -bottom-1 left-0 right-0 h-1.5 rounded-full bg-brand-gold/60" />
                  </span>
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
                Nikmati kelezatan Ayam Penyet Cabe Ijo legendaris di Jakarta
                Pusat. Ayam ungkep rempah yang empuk dipadukan sambal cabe ijo
                ulek segar yang mantap di setiap suapan.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onNavigateToMenu}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-green px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-green-dark hover:shadow-lg sm:text-base"
                >
                  Lihat Menu Lengkap
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={onNavigateToLocation}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-emerald-950/15 bg-white px-7 py-3.5 text-sm font-bold text-brand-ink shadow-xs transition-all hover:border-brand-green/40 hover:bg-brand-green-light/50 hover:text-brand-green sm:text-base"
                >
                  <MapPin size={17} className="text-brand-green" />
                  Lokasi Outlet
                </button>
              </div>

              {/* Trust / Key Highlights */}
              <div className="grid grid-cols-3 gap-3 border-t border-emerald-950/10 pt-6 sm:max-w-lg sm:gap-6">
                <div>
                  <p className="text-lg font-black text-brand-green sm:text-2xl">
                    2 Cabang
                  </p>
                  <p className="text-[11px] font-medium text-gray-500 sm:text-xs">
                    Tanah Abang, Jakpus
                  </p>
                </div>
                <div>
                  <p className="text-lg font-black text-brand-green sm:text-2xl">
                    08–23 WIB
                  </p>
                  <p className="text-[11px] font-medium text-gray-500 sm:text-xs">
                    Buka Setiap Hari
                  </p>
                </div>
                <div>
                  <p className="text-lg font-black text-brand-red sm:text-2xl">
                    Mulai 12k
                  </p>
                  <p className="text-[11px] font-medium text-gray-500 sm:text-xs">
                    Paket Hemat & Puas
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="relative flex justify-center lg:col-span-5"
            >
              <div className="relative w-full max-w-[440px]">
                {/* Ambient backdrop */}
                <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-brand-green/15 via-brand-gold/15 to-brand-red/10 blur-2xl" />

                <div className="group relative aspect-square w-full overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl">
                  <Image
                    src="/images/ayam_penyet.png"
                    alt="Ayam Penyet Cabe Ijo AA Sipit"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent" />

                  {/* Top right pill */}
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-black text-brand-ink shadow-md backdrop-blur-xs">
                    <Clock3 size={13} className="text-brand-green" />
                    Ulek Segar Harian
                  </div>

                  {/* Bottom floating card */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/40 bg-white/95 p-3 shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                        <Heart size={18} fill="currentColor" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Menu Terlaris
                        </span>
                        <span className="text-sm font-black text-brand-ink">
                          Ayam Penyet Cabe Ijo
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-xl bg-brand-green-light px-3 py-1.5 text-xs font-black text-brand-green">
                      Rp 18rb
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Menu Preview */}
      <section className="border-t border-emerald-950/5 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-light px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-green">
                <UtensilsCrossed size={13} />
                Menu Andalan
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-brand-ink sm:text-3xl lg:text-4xl">
                Pilihan Favorit Pelanggan
              </h2>
            </div>

            <button
              type="button"
              onClick={onNavigateToMenu}
              className="inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-bold text-brand-green transition-colors hover:text-brand-green-dark"
            >
              Lihat Semua Menu
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-brand-cream/35 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.ribbon && (
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-sm ${
                        item.ribbonColor === "red"
                          ? "bg-brand-red"
                          : "bg-brand-green"
                      }`}
                    >
                      {item.ribbon}
                    </span>
                  )}
                </div>

                <div className="flex flex-grow flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-brand-ink transition-colors group-hover:text-brand-green">
                        {item.name}
                      </h3>
                      <span className="shrink-0 rounded-lg bg-brand-green-light px-2.5 py-1 text-xs font-black text-brand-red">
                        Rp {item.priceLabel}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className="mt-4 inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-brand-green px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-green-dark"
                  >
                    <Plus size={15} />
                    Tambah ke Pesanan
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Selling Points Section */}
      <section
        id="about"
        className="border-t border-emerald-950/5 bg-brand-cream py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              Kualitas Terjaga
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-brand-ink sm:text-3xl lg:text-4xl">
              Kenapa Harus Cabe Ijo AA Sipit?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Kami menyajikan cita rasa khas penyetan nusantara dengan standar
              kebersihan dan kesegaran bahan terbaik setiap hari.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {USP_LIST.map((usp) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.number}
                  className="group relative overflow-hidden rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon size={22} />
                    </div>
                    <span className="text-2xl font-black text-brand-green/15">
                      {usp.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-ink">
                    {usp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {usp.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PromoSection onAddToCart={onAddToCart} />
    </div>
  );
}
