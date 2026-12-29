"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  MapPin,
  ExternalLink,
} from "lucide-react";
import {
  BRAND_INFO,
  BRANCHES,
  formatRupiah,
  type MenuItem,
} from "@/lib/data";

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCHES[0].id);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, entry) => sum + entry.item.priceValue * entry.quantity,
    0
  );

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const buildWhatsAppLink = () => {
    const lines = [
      `Halo *${BRAND_INFO.name}*, saya mau pesan:`,
      "",
      ...cart.map(
        ({ item, quantity }, idx) =>
          `${idx + 1}. ${item.name} x${quantity} (${formatRupiah(
            item.priceValue * quantity
          )})`
      ),
      "",
      `*Total: ${formatRupiah(totalPrice)}*`,
      `Outlet: ${selectedBranch.name}`,
    ];
    if (note.trim()) {
      lines.push(`Catatan: ${note.trim()}`);
    }
    return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang Pesanan"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-light text-brand-green">
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <h2 className="text-base font-black text-brand-ink">
                    Keranjang Pesanan
                  </h2>
                  <p className="text-xs text-gray-500">
                    {totalItems > 0
                      ? `${totalItems} item dipilih`
                      : "Belum ada menu dipilih"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup keranjang"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-cream text-brand-green">
                    <ShoppingBag size={28} />
                  </div>
                  <h3 className="text-base font-extrabold text-brand-ink">
                    Keranjang masih kosong
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-gray-500">
                    Pilih ayam penyet, bebek, atau paket hemat favoritmu lalu
                    pesan langsung lewat WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseMenu();
                    }}
                    className="mt-5 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-brand-green px-6 text-xs font-bold text-white transition-colors hover:bg-brand-green-dark"
                  >
                    Jelajahi Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Items */}
                  <div className="space-y-3">
                    {cart.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-brand-cream/40 p-3"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-extrabold text-brand-ink">
                            {item.name}
                          </h4>
                          <p className="mt-0.5 text-xs font-bold text-brand-red">
                            {formatRupiah(item.priceValue)}
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center gap-1 rounded-full border border-emerald-950/10 bg-white p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Kurangi ${item.name}`}
                                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-brand-green-light hover:text-brand-green"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="min-w-6 text-center text-xs font-black text-brand-ink">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Tambah ${item.name}`}
                                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-brand-green-light hover:text-brand-green"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Hapus ${item.name}`}
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-red-50 hover:text-brand-red"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Branch Selector */}
                  <div className="space-y-2 border-t border-gray-100 pt-4">
                    <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gray-500">
                      <MapPin size={13} className="text-brand-green" />
                      Pilih Outlet
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {BRANCHES.map((branch) => {
                        const active = branch.id === selectedBranchId;
                        return (
                          <button
                            key={branch.id}
                            type="button"
                            onClick={() => setSelectedBranchId(branch.id)}
                            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                              active
                                ? "border-brand-green bg-brand-green-light text-brand-green"
                                : "border-gray-200 bg-white text-gray-600 hover:border-brand-green/40"
                            }`}
                          >
                            {branch.shortName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="cart-note"
                      className="block text-xs font-extrabold uppercase tracking-wider text-gray-500"
                    >
                      Catatan Pesanan (Opsional)
                    </label>
                    <textarea
                      id="cart-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Contoh: Sambal dipisah, lalapan lebih banyak..."
                      className="w-full rounded-xl border border-gray-200 bg-brand-cream/30 px-3 py-2 text-xs text-brand-ink placeholder:text-gray-400 focus:border-brand-green focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {cart.length > 0 && (
              <div className="border-t border-gray-100 bg-white px-5 py-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500">
                    Estimasi Total
                  </span>
                  <span className="text-lg font-black text-brand-ink">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#20ba5a]"
                >
                  <MessageCircle size={18} />
                  Kirim Pesanan via WhatsApp
                </a>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={selectedBranch.gofoodUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:underline"
                  >
                    Buka GoFood {selectedBranch.shortName}
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="cursor-pointer text-xs font-semibold text-gray-400 transition-colors hover:text-brand-red"
                  >
                    Kosongkan
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
