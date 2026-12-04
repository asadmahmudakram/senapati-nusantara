// src/data/galeri.ts

// src/data/galeri.ts

export type Foto = { src: string; alt: string };

export type Album = {
  slug: string;
  judul: string;
  keterangan?: string;
  foto: Foto[];
};

export type Video = {
  /** ID video YouTube, yaitu bagian setelah "v=" di alamat videonya. */
  id: string;
  judul: string;
  /** Tanggal unggah, format YYYY-MM-DD. Contoh: "2026-03-15". */
  tanggal?: string;
};

const nomor = (n: number) => String(n).padStart(2, "0");

/**
 * Membuat daftar foto berurutan dari satu folder di public/images/galeri/.
 * Contoh: seri("mas-3/kongres", "Kongres MAS #3", 9) mengharapkan file
 *   public/images/galeri/mas-3/kongres/01.webp ... 09.webp
 */
function seri(
  folder: string,
  label: string,
  jumlah: number,
  ext: "webp" | "jpg" = "webp",
): Foto[] {
  return Array.from({ length: jumlah }, (_, i) => ({
    src: `/galeri/foto/${folder}/foto-${i + 1}.${ext}`,
    alt: `${label}, foto ${i + 1}`,
  }));
}

export const albums: Album[] = [
  {
    slug: "mas-3-kongres",
    judul: "Kongres MAS #3",
    keterangan: "Dokumentasi Kongres Musyawarah Agung SENAPATI NUSANTARA #3.",
    foto: seri("mas-3-kongres", "Kongres MAS #3", 9),
  },
  {
    slug: "mas-3-pagelaran",
    judul: "Pagelaran MAS #3",
    keterangan: "Dokumentasi Pagelaran keris dan tosan aji MAS #3.",
    foto: seri("mas-3-pagelaran", "Pagelaran MAS #3", 9),
  },
  {
    slug: "mas-3-bursa",
    judul: "Bursa MAS #3",
    keterangan: "Dokumentasi Bursa Tosan Aji MAS #3.",
    foto: seri("mas-3-bursa", "Bursa MAS #3", 9),
  },
];

// channelYoutube dan videos tetap seperti sebelumnya

export const channelYoutube = "https://www.youtube.com/@senapatinusantara8328";

/**
 * Tambahkan video di sini. Contoh:
 *   { id: "dQw4w9WgXcQ", judul: "Judul video" },
 * Kosongkan bila belum ada: halaman akan menampilkan tautan ke kanal YouTube.
 */
const daftarVideo: Video[] = [
  {
    id: "dZSRF7V_ZJA",
    judul: "MARS SENAPATI NUSANTARA",
    tanggal: "2026-03-09",
  },
  {
    id: "vtV-uGR_260",
    judul: "Pembukaan MAS#2 (Musyawarah Agung Senapati Nusantara)",
    tanggal: "2022-09-17",
  },
  {
    id: "XJNsJHvzR40",
    judul: "RAPAT KERJA AGUNG SENAPATI NUSANTARA",
    tanggal: "2026-01-29",
  },
  {
    id: "qrV3Pi4fuiI",
    judul:
      "Lautan karangan bunga Meninggalnya Ibunda SEKJEN SENAPATI NUSANTARA",
    tanggal: "2021-03-15",
  },
  {
    id: "92r5rWZlWp0",
    judul: "Wawancara dengan Paguyuban Ajisaka Malang",
    tanggal: "2022-09-18",
  },
  {
    id: "C4CCACKguZE",
    judul: "Senapati Nusantara Organisasi Budaya Terbesar di Nusantara",
    tanggal: "2020-01-09",
  },
  {
    id: "Sub5qqgReBc",
    judul: "PENGERAK KEBANGKITAN KERIS “NUSANTARA",
    tanggal: "2018-01-08",
  },
  {
    id: "okRduHa101o",
    judul: "Penutupan MAS#2 (Musyawarah Agung Senapati Nusantara)",
    tanggal: "2022-09-18",
  },
  {
    id: "xe9wVThs_UI",
    judul: "Senapati Nusantara Agenda MAS#2",
    tanggal: "2022-09-24",
  },
  { id: "T_fvOmNFzHE", judul: "Pesona keris di Lombok", tanggal: "2022-03-16" },
  {
    id: "RvhJaV8GQkU",
    judul:
      "sekjen senapati nusantara Ir hasto kristiyanto MM menganugrahkan sumenep sebagai kota keris",
    tanggal: "2017-12-07",
  },
  {
    id: "sZgkNiHYzQM",
    judul:
      "arak arakan menyambut kedatangan sekjen dan wasekjen senapati nusantara “ Ir HASTO K dan nurjianto",
    tanggal: "2017-12-07",
  },
  {
    id: "mOhIB9jjRkg",
    judul:
      "senapati nusantara( serikat nasional pelestari tosan aji nusantara) pembukaan pameran di musium solo",
    tanggal: "2017-12-04",
  },
  {
    id: "DxsI5L3c3n0",
    judul: "dukungan dari para sesepuh keris utuk senapati nusantara",
    tanggal: "2018-01-08",
  },
  {
    id: "7nRVgx_8TT8",
    judul: "Persiapan Acara MAS-SN#3 (H-1)",
    tanggal: "2026-11-27",
  },
  {
    id: "bwap-iilyaw",
    judul: "BAGAIMANA AWAL PROSES PEMBUATAN KERIS ?!",
    tanggal: "2026-12-01",
  },
  {
    id: "_nE2r311nqU",
    judul: "BANYAK PEBURSA PUNYA PUSAKA DENGAN NILAI FANTASTIS !",
    tanggal: "2026-11-29",
  },
  {
    id: "eCw58egCT44",
    judul: "PENGUNJUNG ANTUSIAS MENGENAL WARISAN TOSAN AJI NUSANTARA !",
    tanggal: "2026-12-02",
  },
  {
    id: "TvYhd4NmwAE",
    judul:
      "HARI TERAKHIR, SENAPATI NUSANTARA SIAPKAN LANGKAH PELESTARIAN BUDAYA !",
    tanggal: "2026-12-02",
  },
  {
    id: "94jeEzb2tbc",
    judul: "25 KERIS MASTERPIECE AKAN DIPAMERKAN (H-1)",
    tanggal: "2026-11-26",
  },
  {
    id: "HVaNrhWgzL8",
    judul: "25 KERIS MASTERPIECE ADA DI PAGELARAN MAS-SN#3 !",
    tanggal: "2026-11-27",
  },
  {
    id: "P1COdQK3pms",
    judul: "PERBEDAAN NEGARA BUKAN BERARTI TIDAK ADA TOSAN AJI !",
    tanggal: "2026-11-29",
  },
  {
    id: "-nE9nhLveXk",
    judul: "HARI KE-1 MUSYAWARAH AGUNG SENAPATI NUSANTARA!",
    tanggal: "2026-11-27",
  },
  {
    id: "0Do4Ibr5elc",
    judul: "4 NEGARA TETANGGA IKUT HADIR DI MAS-SN#3 !",
    tanggal: "2026-11-28",
  },
  {
    id: "Go2s-esNEeU",
    judul: "SELURUH PAGUYUBAN TOSAN AJI MEMBERIKAN ASPIRASI !",
    tanggal: "2026-11-28",
  },
  {
    id: "hdxQyA-tYZY",
    judul: "RANO KARNO MEMBUKA MUSYAWARAH AGUNG SENAPATI NUSANTARA KE-3 !",
    tanggal: "2026-11-27",
  },
];

/** Terbaru di atas. Video tanpa tanggal ditaruh paling bawah. */
export const videos: Video[] = [...daftarVideo].sort((a, b) => {
  if (!a.tanggal && !b.tanggal) return 0;
  if (!a.tanggal) return 1;
  if (!b.tanggal) return -1;
  return b.tanggal.localeCompare(a.tanggal);
});
