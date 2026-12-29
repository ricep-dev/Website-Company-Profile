"use client";

import { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  ExternalLink,
  Copy,
  Check,
  Compass,
  Navigation,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
import { BRANCHES, BRAND_INFO } from "@/lib/data";

export default function LocationSection() {
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCHES[0].id);
  const [copied, setCopied] = useState(false);

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedBranch.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section className="mx-auto w-full max-w-7xl flex-grow px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-light px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-green">
            <Compass size={14} />
            Kunjungi Outlet Kami
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-brand-ink sm:text-4xl lg:text-5xl">
            Lokasi & Jam Buka
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Nikmati sensasi pedas gurih langsung di warung kami. Tersedia dua
            cabang strategis di Jakarta Pusat yang buka setiap hari.
          </p>
        </div>

        {/* Branch Switcher */}
        <div className="inline-flex w-full rounded-2xl border border-emerald-950/10 bg-white p-1.5 shadow-xs sm:w-auto">
          {BRANCHES.map((branch) => {
            const active = branch.id === selectedBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => {
                  setSelectedBranchId(branch.id);
                  setCopied(false);
                }}
                className={`flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all sm:flex-initial sm:text-sm ${
                  active
                    ? "bg-brand-green text-white shadow-xs"
                    : "text-gray-600 hover:bg-brand-cream hover:text-brand-green"
                }`}
              >
                {branch.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Map Container */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex flex-grow flex-col rounded-3xl border border-emerald-950/10 bg-white p-3 shadow-sm sm:p-4">
            <div className="relative min-h-[300px] w-full flex-grow overflow-hidden rounded-2xl border border-gray-100 bg-brand-cream sm:min-h-[400px] lg:min-h-[500px]">
              <iframe
                key={selectedBranch.id}
                src={selectedBranch.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
                title={`Peta Lokasi ${selectedBranch.name}`}
              />
            </div>

            <div className="mt-3 flex flex-col items-start justify-between gap-3 px-1 py-1 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-green" />
                <span>{selectedBranch.landmark}</span>
              </div>

              <a
                href={selectedBranch.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-green-dark sm:w-auto"
              >
                <Navigation size={14} />
                Buka Google Maps
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Address Card */}
          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-xs sm:p-7">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-green-light text-brand-green">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Outlet Terpilih
                  </span>
                  <h2 className="text-lg font-black text-brand-ink">
                    {selectedBranch.name}
                  </h2>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-gray-600">
                {selectedBranch.address}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green-light/40 px-4 py-2.5 text-xs font-extrabold text-brand-green transition-colors hover:bg-brand-green hover:text-white sm:text-sm"
            >
              {copied ? (
                <>
                  <Check size={16} />
                  Alamat Berhasil Disalin
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Salin Alamat Outlet
                </>
              )}
            </button>
          </div>

          {/* Operating Hours & Contact */}
          <div className="space-y-5 rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-green-light text-brand-green">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="text-lg font-black text-brand-ink">
                  Jam Operasional
                </h3>
                <p className="text-xs text-gray-500">
                  Buka setiap hari termasuk hari libur
                </p>
              </div>
            </div>

            <div className="space-y-2.5 rounded-2xl bg-brand-cream/60 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-600">
                  Senin – Minggu
                </span>
                <span className="rounded-lg bg-brand-green-light px-3 py-1 text-xs font-extrabold text-brand-green">
                  {selectedBranch.hours}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-light/70 text-brand-green">
                  <Phone size={17} />
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-gray-400">
                    Telepon / WhatsApp
                  </span>
                  <a
                    href={`tel:${BRAND_INFO.phoneRaw}`}
                    className="text-sm font-extrabold text-brand-ink hover:text-brand-green"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery CTA Card */}
          <div className="relative overflow-hidden rounded-3xl bg-brand-green-dark p-6 text-white shadow-md sm:p-7">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-green/60 blur-2xl" />
            <div className="relative z-10 space-y-3">
              <h3 className="text-lg font-black">
                Layanan Delivery & Pesan Cepat
              </h3>
              <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
                Tidak sempat mampir? Pesan langsung dari{" "}
                {selectedBranch.name} lewat GoFood atau chat WhatsApp kami.
              </p>

              <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                <a
                  href={selectedBranch.gofoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-brand-green transition-colors hover:bg-brand-cream"
                >
                  <ShoppingBag size={15} />
                  GoFood {selectedBranch.shortName}
                </a>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#20ba5a]"
                >
                  <MessageCircle size={15} />
                  Order WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
