import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import {
  Wallet,
  Calendar,
  CreditCard,
  BadgePercent,
  RotateCcw,
  FileText,
} from "lucide-react";

const services = [
  {
    title: "Pembayaran UKT",
    description: "Pengajuan pembayaran Uang Kuliah Tunggal dengan berbagai metode pembayaran yang tersedia",
    icon: Wallet,
    href: "/pengajuan?type=pembayaran_ukt",
  },
  {
    title: "Cicilan UKT",
    description: "Pengajuan cicilan pembayaran UKT dalam beberapa termin sesuai kemampuan finansial",
    icon: CreditCard,
    href: "/pengajuan?type=cicilan_ukt",
  },
  {
    title: "Penundaan UKT",
    description: "Pengajuan penundaan pembayaran UKT karena kendala finansial sementara",
    icon: Calendar,
    href: "/pengajuan?type=penundaan_ukt",
  },
  {
    title: "Keringanan Biaya",
    description: "Pengajuan keringanan biaya kuliah untuk mahasiswa berprestasi atau dari keluarga kurang mampu",
    icon: BadgePercent,
    href: "/pengajuan?type=keringanan_biaya",
  },
  {
    title: "Refund / Pengembalian",
    description: "Pengajuan pengembalian dana pembayaran yang berlebih, keliru, atau karena cuti/undur diri",
    icon: RotateCcw,
    href: "/pengajuan?type=refund",
  },
  {
    title: "Layanan Lainnya",
    description: "Pengajuan dispensasi keuangan lainnya yang tidak tercakup dalam kategori di atas",
    icon: FileText,
    href: "/pengajuan?type=lainnya",
  },
];

const Layanan = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in">
                Daftar Layanan
              </h1>
              <p className="text-primary-foreground/80 animate-slide-up">
                Pilih jenis layanan dispensasi keuangan yang sesuai dengan kebutuhan Anda
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12">
          <div className="container">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  {...service}
                  delay={index + 1}
                />
              ))}
            </div>

            {/* Info Box */}
            <div className="mt-12 p-6 rounded-2xl bg-secondary/50 border border-border">
              <h3 className="font-semibold text-foreground mb-3">
                Informasi Penting
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Pastikan data yang diisi benar dan dapat dipertanggungjawabkan
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Simpan nomor pengajuan untuk memantau status layanan
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Pengajuan akan diproses dalam 3-5 hari kerja
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Hubungi bagian keuangan jika ada pertanyaan lebih lanjut
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Layanan;
