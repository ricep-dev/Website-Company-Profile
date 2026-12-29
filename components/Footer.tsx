"use client";

import Image from "next/image";
import { Share2, Phone, MapPin, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { BRAND_INFO, BRANCHES } from "@/lib/data";
import type { TabKey } from "./Navbar";

interface FooterProps {
  setActiveTab?: (tab: TabKey) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleLinkClick = (tab: TabKey, e: React.MouseEvent) => {
    if (setActiveTab) {
      e.preventDefault();
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: BRAND_INFO.name,
          text: `${BRAND_INFO.name} — ${BRAND_INFO.tagline}`,
          url: window.location.href,
        });
      } catch {
        // User cancelled share sheet
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <footer className="mt-auto border-t border-emerald-950/15 bg-brand-green-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-white/20 bg-white">
                <Image
                  src="/images/logo.png"
                  alt="Logo Ayam Penyet Cabe Ijo AA Sipit"
                  width={44}
                  height={44}
                  className="h-full w-full scale-110 object-cover"
                />
              </div>
              <div>
                <span className="block text-base font-black tracking-wide text-white">
                  {BRAND_INFO.name}
                </span>
                <span className="text-xs font-semibold text-brand-gold">
                  {BRAND_INFO.tagline} • Sejak {BRAND_INFO.since}
                </span>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Warisan kuliner penyetan nusantara dengan ayam ungkep rempah empuk
              dan sambal cabe ijo ulek segar setiap hari di Jakarta Pusat.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#20ba5a]"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
              <a
                href={`tel:${BRAND_INFO.phoneRaw}`}
                aria-label="Hubungi telepon"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <Phone size={16} />
              </a>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Bagikan halaman"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>

          {/* Navigasi */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-black uppercase tracking-widest text-brand-gold">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href="#"
                  onClick={(e) => handleLinkClick("home", e)}
                  className="transition-colors hover:text-white"
                >
                  Beranda & Cerita
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => handleLinkClick("menu", e)}
                  className="transition-colors hover:text-white"
                >
                  Menu Lengkap
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => handleLinkClick("location", e)}
                  className="transition-colors hover:text-white"
                >
                  Lokasi Cabang
                </a>
              </li>
            </ul>
          </div>

          {/* Pesan Online */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-black uppercase tracking-widest text-brand-gold">
              Pesan Online
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {BRANCHES.map((branch) => (
                <li key={branch.id}>
                  <a
                    href={branch.gofoodUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>GoFood {branch.shortName}</span>
                    <ExternalLink size={12} className="opacity-70" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <span>Order Langsung WhatsApp</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>
              </li>
            </ul>
          </div>

          {/* Outlet & Jam Buka */}
          <div className="space-y-3 lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-brand-gold">
              Jam Operasional & Kontak
            </h4>
            <div className="space-y-2.5 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <Clock size={16} className="mt-0.5 shrink-0 text-brand-gold" />
                <div>
                  <p className="font-semibold text-white">Setiap Hari</p>
                  <p className="text-xs text-white/70">{BRAND_INFO.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-gold" />
                <p className="text-xs leading-relaxed text-white/75">
                  Kebon Kacang & Tenaga Listrik, Tanah Abang, Jakarta Pusat
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-brand-gold" />
                <a
                  href={`tel:${BRAND_INFO.phoneRaw}`}
                  className="text-xs font-semibold text-white hover:underline"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>{BRAND_INFO.tagline} • Jakarta Pusat</p>
        </div>
      </div>
    </footer>
  );
}
