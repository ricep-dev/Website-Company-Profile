"use client";

import Image from "next/image";
import { Award, Flame, Heart, ArrowRight } from "lucide-react";
import PromoSection from "./PromoSection";

interface HomeSectionProps {
  onNavigateToMenu: () => void;
}

export default function HomeSection({ onNavigateToMenu }: HomeSectionProps) {
  return (
    <div className="font-sans flex-grow">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-br from-white via-brand-cream/30 to-brand-cream/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Hero Left Content */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green-light text-brand-green text-xs font-bold uppercase tracking-wider">
                <Flame size={14} className="animate-pulse" />
                Real Spice, Real Local
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-green leading-[1.1] tracking-tight">
                Ingat Pedas, <br />
                <span className="text-brand-red">Ingat AA SIPIT!</span>
              </h1>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
                Nikmati kelezatan Ayam Penyet Cabe Ijo khas AA Sipit yang legendaris. Daging ayam empuk bumbu ungkep rempah pilihan dengan siraman sambal ijo ulek segar yang tak terlupakan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={onNavigateToMenu}
                  className="bg-brand-green hover:bg-[#0f4b2a] text-white px-8 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Lihat Menu Lengkap
                  <ArrowRight size={18} />
                </button>
                <a
                  href="#about"
                  className="border-2 border-brand-green text-brand-green bg-white hover:bg-brand-green-light px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-center transition-all cursor-pointer"
                >
                  Tentang Kami
                </a>
              </div>
            </div>

            {/* Hero Right Image */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[450px] aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <Image
                  src="/images/ayam_penyet.png"
                  alt="Ayam Penyet Cabe Ijo AA Sipit"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />

                {/* Float Badge overlay */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs px-4 py-2.5 rounded-xl shadow-lg border border-gray-100 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center">
                    <Heart size={16} fill="currentColor" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-gray-400 uppercase leading-none">
                      Terfavorit
                    </span>
                    <span className="text-xs font-black text-gray-800">
                      Sambal Ijo Ulek Segar
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Unique Selling Points Section */}
      <section id="about" className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-brand-green font-sans">
              Kenapa Harus Cabe Ijo AA Sipit?
            </h2>
            <p className="mt-3 text-gray-500 text-sm sm:text-base leading-relaxed">
              Kami menyajikan cita rasa khas masakan penyetan nusantara dengan standar rasa yang terjaga dan kualitas bahan terbaik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* USP 1 */}
            <div className="bg-brand-cream/20 p-8 rounded-2xl border border-brand-cream/40 flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-brand-green text-white flex items-center justify-center shadow-md">
                <Flame size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-lg font-black text-gray-800">
                Sambal Ulek Segar
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                Sambal ijo kami diulek segar setiap hari menggunakan cabai hijau pilihan dan bumbu rahasia. Pedasnya pas, gurih, dan menggugah selera.
              </p>
            </div>

            {/* USP 2 */}
            <div className="bg-brand-cream/20 p-8 rounded-2xl border border-brand-cream/40 flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-brand-green text-white flex items-center justify-center shadow-md">
                <Award size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-lg font-black text-gray-800">
                Ayam Bumbu Ungkep
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                Ayam segar dimasak lambat (diungkep) dengan rempah-rempah nusantara sebelum digoreng, sehingga bumbunya meresap sampai ke tulang.
              </p>
            </div>

            {/* USP 3 */}
            <div className="bg-brand-cream/20 p-8 rounded-2xl border border-brand-cream/40 flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-brand-green text-white flex items-center justify-center shadow-md">
                <Heart size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-lg font-black text-gray-800">
                Resep Tradisional
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                Warisan kuliner lokal dengan resep asli yang kami pertahankan sejak tahun 2010 demi kepuasan lidah penikmat penyetan sejati.
              </p>
            </div>

          </div>
        </div>
      </section>

      <PromoSection />
    </div>
  );
}
