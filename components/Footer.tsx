"use client";

import Image from "next/image";
import { Share2, Phone } from "lucide-react";

interface FooterProps {
  setActiveTab?: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleLinkClick = (tab: string, e: React.MouseEvent) => {
    if (setActiveTab) {
      e.preventDefault();
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-white border-t border-gray-100 text-gray-600 py-12 mt-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 text-left">

          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border border-brand-green-light">
                <Image
                  src="/images/logo.png"
                  alt="Logo Ayam Penyet Cabe Ijo AA Sipit"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <span className="font-extrabold text-lg tracking-wider text-brand-green font-sans">
                AA Sipit
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Real Spice, Real Local. Warisan rasa sambal ijo yang tak terlupakan sejak tahun 2010.
            </p>
          </div>

          {/* Column 2: Navigasi */}
          <div>
            <h4 className="font-extrabold text-sm text-brand-green uppercase tracking-wider mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#"
                  onClick={(e) => handleLinkClick("home", e)}
                  className="hover:text-brand-green transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => handleLinkClick("menu", e)}
                  className="text-brand-green font-semibold hover:underline"
                >
                  Menu Lengkap
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => handleLinkClick("location", e)}
                  className="hover:text-brand-green transition-colors"
                >
                  Lokasi Cabang
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Temukan Kami */}
          <div>
            <h4 className="font-extrabold text-sm text-brand-green uppercase tracking-wider mb-4">
              Temukan Kami
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">
                  GoFood
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">
                  GrabFood
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Jam Operasional */}
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="font-extrabold text-sm text-brand-green uppercase tracking-wider mb-3">
                Jam Operasional
              </h4>
              <p className="text-sm text-gray-600 font-medium">
                Setiap Hari: 08.00 - 21.00 WIB
              </p>
            </div>

            {/* Action Buttons (Share and Phone) */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Cabe Ijo AA Sipit",
                      url: window.location.href,
                    });
                  } else {
                    alert("Link disalin ke papan klip!");
                    navigator.clipboard.writeText(window.location.href);
                  }
                }}
                className="w-10 h-10 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition-all cursor-pointer"
                aria-label="Bagikan"
              >
                <Share2 size={16} />
              </button>
              <a
                href="tel:+628123456789"
                className="w-10 h-10 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition-all"
                aria-label="Hubungi Kami"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© 2026 Ayam Penyet Cabe Ijo AA Sipit. Real Spice, Real Local.</p>
        </div>
      </div>
    </footer>
  );
}
