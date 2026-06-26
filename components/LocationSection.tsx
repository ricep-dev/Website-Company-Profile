"use client";

import { useState } from "react";
import { MapPin, Clock, Phone, ExternalLink, Copy, Check, Compass, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export default function LocationSection() {
  const [copied, setCopied] = useState(false);
  const address = "Jl. Kb. Kacang 9 No.64, RT.1/RW.3, Kb. Kacang, Kecamatan Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10240";
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521235313271!2d106.81559817582528!3d-6.194729193792945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f16d2a44a6ab%3A0xc3fa595e1e70e176!2sAyam%20Penyet%20Cabe%20Ijo%20AA%20Sipit!5e0!3m2!1sid!2sid!4v1719293400000!5m2!1sid!2sid";
  const directionsUrl = "https://maps.app.goo.gl/19Rsw2K5QkGj3g8A8"; // Direct google maps share link

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex-grow font-sans">
      {/* Header Section */}
      <div className="mb-10 text-left">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green-light text-brand-green text-xs font-bold uppercase tracking-wider mb-2">
          <Compass size={14} className="animate-spin-slow" />
          Kunjungi Outlet Kami
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-green tracking-tight">
          Lokasi & Jam Buka
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl text-base md:text-lg leading-relaxed">
          Nikmati sensasi pedas gurih langsung di warung kami. Kami siap menyambut kehadiran Anda dengan hidangan hangat yang higienis dan nikmat.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

        {/* Left Side: Map Container */}
        <div className="lg:col-span-7 flex flex-col h-full">
          <div className="bg-white rounded-3xl border border-gray-100 p-3 shadow-md hover:shadow-lg transition-shadow flex-grow flex flex-col min-h-[400px] lg:min-h-[500px]">
            <div className="relative w-full flex-grow rounded-2xl overflow-hidden border border-gray-100 shadow-inner">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
                title="Ayam Penyet Cabe Ijo AA Sipit Location Map"
              ></iframe>
            </div>

            {/* Quick Map Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-3 gap-3 px-2 py-1">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-2 h-2 rounded-full bg-brand-green animate-ping"></span>
                <span>Berlokasi strategis di dekat Grand Indonesia & Plaza Indonesia</span>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-brand-green hover:bg-[#0f4b2a] text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
              >
                <Navigation size={14} />
                Petunjuk Arah Google Maps
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Information Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">

          {/* Card 1: Address Detail */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-md hover:shadow-lg transition-shadow text-left flex flex-col justify-between h-fit gap-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-green-light text-brand-green flex items-center justify-center shadow-xs">
                <MapPin size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-800">Alamat Outlet</h3>
                <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                  {address}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleCopy}
                className="flex-1 border-2 border-brand-green text-brand-green bg-white hover:bg-brand-green-light px-5 py-3 rounded-2xl text-sm font-extrabold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-brand-green stroke-[3]" />
                    Berhasil Disalin
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Salin Alamat
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 2: Operating Hours & Contacts */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-md hover:shadow-lg transition-shadow text-left flex flex-col gap-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-green-light text-brand-green flex items-center justify-center shadow-xs">
                <Clock size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-800">Jam Operasional</h3>
                <div className="mt-4 space-y-2.5">
                  <div className="flex justify-between items-center text-sm font-medium border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Senin - Minggu</span>
                    <span className="text-brand-green font-bold bg-brand-green-light/60 px-3 py-1 rounded-lg text-xs">
                      08:00 - 23:00 WIB
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>* Hari Libur Nasional</span>
                    <span>Tetap Buka</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-green-light/40 text-brand-green flex items-center justify-center">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-black tracking-wider leading-none">Hubungi Kami</span>
                  <a href="tel:+6285706283725" className="text-sm font-extrabold text-gray-700 hover:text-brand-green transition-colors">
                    085706283725
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Small promo card */}
          <div className="bg-brand-green text-white rounded-3xl p-6 md:p-8 text-left relative overflow-hidden flex-grow flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0f4b2a] rounded-full blur-2xl opacity-60 -mr-10 -mt-10"></div>
            <h4 className="text-lg font-black leading-snug relative z-10">Layanan Delivery & Pesan Online</h4>
            <p className="mt-2 text-xs text-brand-green-light leading-relaxed max-w-xs relative z-10">
              Tidak sempat datang ke outlet? Pesan langsung melalui GoFood, GrabFood, atau hubungi CS kami lewat WhatsApp.
            </p>
            <div className="mt-4 flex gap-2 relative z-10">
              <a
                href="https://gofood.link"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-brand-green font-bold text-xs px-4 py-2 rounded-xl hover:bg-brand-cream transition-colors text-center cursor-pointer"
              >
                GoFood
              </a>
              <a
                href="https://grab.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-brand-green font-bold text-xs px-4 py-2 rounded-xl hover:bg-brand-cream transition-colors text-center cursor-pointer"
              >
                GrabFood
              </a>
              <a
                href="https://wa.me/6285706283725"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-[#20ba5a] transition-colors text-center cursor-pointer"
              >
                WhatsApp
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
