export interface MenuItem {
  id: string;
  name: string;
  priceValue: number;
  priceLabel: string;
  description: string;
  image: string;
  category: "Ayam" | "Bebek" | "Lauk Pauk" | "Minuman" | "Camilan";
  ribbon?: "BEST SELLER" | "MUST TRY" | "PAKET HEMAT";
  ribbonColor?: "red" | "green";
  spiceTag?: string;
  featuredOnHome?: boolean;
}

export interface BranchInfo {
  id: string;
  name: string;
  shortName: string;
  address: string;
  landmark: string;
  hours: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  gofoodUrl: string;
}

export interface PromoPackage {
  id: string;
  menuItemId: string;
  name: string;
  priceValue: number;
  priceLabel: string;
  description: string;
  image: string;
  tag: string;
}

export const BRAND_INFO = {
  name: "Ayam Penyet Cabe Ijo AA Sipit",
  shortName: "AA Sipit",
  tagline: "Real Spice, Real Local",
  since: "2010",
  hours: "08.00 - 23.00 WIB",
  phoneDisplay: "0857-0628-3725",
  phoneRaw: "+6285706283725",
  whatsappNumber: "6285706283725",
  whatsappUrl: "https://wa.me/6285706283725",
};

export const BRANCHES: BranchInfo[] = [
  {
    id: "kebon-kacang",
    name: "Cabang Kebon Kacang",
    shortName: "Kebon Kacang",
    address:
      "Jl. Kb. Kacang 9 No.64, RT.1/RW.3, Kb. Kacang, Kecamatan Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10240",
    landmark: "Dekat Grand Indonesia & Plaza Indonesia",
    hours: "08.00 - 23.00 WIB",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521235313271!2d106.81559817582528!3d-6.194729193792945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f16d2a44a6ab%3A0xc3fa595e1e70e176!2sAyam%20Penyet%20Cabe%20Ijo%20AA%20Sipit!5e0!3m2!1sid!2sid!4v1719293400000!5m2!1sid!2sid",
    directionsUrl: "https://maps.app.goo.gl/19Rsw2K5QkGj3g8A8",
    gofoodUrl:
      "https://gofood.co.id/en/jakarta/restaurant/ayam-penyet-cabe-ijo-aa-sipit-jl-kebon-kacang-9-7ce3bdf9-27b4-42b5-86d9-5208b63e7d1f",
  },
  {
    id: "tenaga-listrik",
    name: "Cabang Tenaga Listrik",
    shortName: "Tenaga Listrik",
    address:
      "Jl. Tenaga Listrik 1 RT.14/RW.16, Kebon Melati, Kecamatan Tanah Abang, Kota Jakarta Pusat, DKI Jakarta",
    landmark: "Area Tanah Abang & Kebon Melati",
    hours: "08.00 - 23.00 WIB",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Ayam+Penyet+Cabe+Ijo+AA+Sipit+Jl.+Tenaga+Listrik+1+Jakarta+Pusat&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Ayam+Penyet+Cabe+Ijo+AA+Sipit+Jl.+Tenaga+Listrik+1+Jakarta+Pusat",
    gofoodUrl:
      "https://gofood.co.id/en/jakarta/restaurant/ayam-penyet-cabe-ijo-aa-sipit-jl-tenaga-listrik-1-rt14-rw16-afe08519-3c66-43fd-90b0-26cca44831b0",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Ayam Penyet Cabe Ijo",
    priceValue: 18000,
    priceLabel: "18k",
    description:
      "Ayam goreng empuk dipenyet dengan sambal ijo ulek segar khas AA Sipit yang gurih dan pedas mantap.",
    image: "/images/ayam_penyet.png",
    category: "Ayam",
    ribbon: "BEST SELLER",
    ribbonColor: "red",
    spiceTag: "Pedas Mantap",
    featuredOnHome: true,
  },
  {
    id: "2",
    name: "Ayam Paha Goreng",
    priceValue: 18000,
    priceLabel: "18k",
    description:
      "Paha ayam ungkep bumbu rempah nusantara yang gurih meresap, lengkap dengan lalapan dan sambal ijo.",
    image: "/images/ayam_paha.png",
    category: "Ayam",
    spiceTag: "Juicy",
  },
  {
    id: "5",
    name: "Nasi + Ayam Paha",
    priceValue: 20000,
    priceLabel: "20k",
    description:
      "Paket hemat nasi hangat pulen dengan paha ayam goreng empuk, lalapan segar, dan sambal ijo ulek.",
    image: "/images/nasi_ayam_paha.png",
    category: "Ayam",
    ribbon: "PAKET HEMAT",
    ribbonColor: "green",
    featuredOnHome: true,
  },
  {
    id: "6",
    name: "Nasi + Ayam Dada",
    priceValue: 21000,
    priceLabel: "21k",
    description:
      "Satu porsi nasi hangat dengan potongan ayam dada goreng renyah dan siraman sambal ijo ulek segar.",
    image: "/images/nasi_ayam_dada.png",
    category: "Ayam",
  },
  {
    id: "7",
    name: "Nasi + Ayam Paha + Tahu + Tempe",
    priceValue: 25000,
    priceLabel: "25k",
    description:
      "Paket komplit kenyang dengan nasi hangat, paha ayam goreng, tahu, tempe, lalapan, dan sambal ijo.",
    image: "/images/nasi_paha_tahu_tempe.png",
    category: "Ayam",
    ribbon: "BEST SELLER",
    ribbonColor: "red",
    featuredOnHome: true,
  },
  {
    id: "3",
    name: "Nasi + Telor Dadar",
    priceValue: 12000,
    priceLabel: "12k",
    description:
      "Nasi hangat dengan telur dadar krispi, tahu, tempe, lalapan, dan sambal ijo khas AA Sipit.",
    image: "/images/nasi_telor_dadar.png",
    category: "Lauk Pauk",
    ribbon: "MUST TRY",
    ribbonColor: "green",
    spiceTag: "Hemat",
    featuredOnHome: true,
  },
  {
    id: "9",
    name: "Bebek Penyet Cabe Ijo",
    priceValue: 28000,
    priceLabel: "28k",
    description:
      "Bebek goreng empuk bumbu ungkep rempah yang kaya rasa, disiram sambal ijo khas AA Sipit.",
    image: "/images/ayam_penyet.png",
    category: "Bebek",
    ribbon: "BEST SELLER",
    ribbonColor: "red",
    spiceTag: "Empuk",
  },
  {
    id: "10",
    name: "Bebek Goreng Kremes",
    priceValue: 27000,
    priceLabel: "27k",
    description:
      "Bebek goreng renyah ditaburi kremesan gurih lengkap dengan lalapan segar dan sambal ijo.",
    image: "/images/ayam_paha.png",
    category: "Bebek",
  },
  {
    id: "4",
    name: "Teh Pucuk Harum",
    priceValue: 5000,
    priceLabel: "5k",
    description:
      "Teh melati manis dingin kemasan botol, sangat pas untuk menemani hidangan pedas.",
    image: "/images/teh_pucuk.png",
    category: "Minuman",
  },
  {
    id: "8",
    name: "Air Mineral",
    priceValue: 5000,
    priceLabel: "5k",
    description:
      "Air mineral kemasan botol dingin atau suhu ruang untuk menyegarkan tenggorokan.",
    image: "/images/air_mineral.png",
    category: "Minuman",
  },
  {
    id: "11",
    name: "Kerupuk Kaleng",
    priceValue: 2000,
    priceLabel: "2k",
    description:
      "Kerupuk putih renyah pelengkap wajib makan ayam penyet agar makin nikmat.",
    image: "/images/nasi_telor_dadar.png",
    category: "Camilan",
  },
  {
    id: "12",
    name: "Pisang Goreng Keju",
    priceValue: 10000,
    priceLabel: "10k",
    description:
      "Pisang goreng manis hangat dengan taburan keju parut dan susu kental manis cokelat.",
    image: "/images/nasi_ayam_paha.png",
    category: "Camilan",
  },
];

export const PROMO_PACKAGES: PromoPackage[] = [
  {
    id: "promo-hemat",
    menuItemId: "5",
    name: "Paket Hemat Ijo",
    priceValue: 20000,
    priceLabel: "20k",
    description: "Nasi hangat, ayam paha goreng, lalapan segar, dan sambal ijo ulek.",
    image: "/images/nasi_ayam_paha.png",
    tag: "Best Value",
  },
  {
    id: "promo-komplit",
    menuItemId: "7",
    name: "Paket Komplit",
    priceValue: 25000,
    priceLabel: "25k",
    description: "Ayam paha, tahu, tempe, nasi hangat, dan sambal ijo khas.",
    image: "/images/nasi_paha_tahu_tempe.png",
    tag: "Favorit",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
