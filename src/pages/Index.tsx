import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Wallet,
  Calendar,
  CreditCard,
  BadgePercent,
  RotateCcw,
  FileText,
  ArrowRight,
  Search,
  Shield,
  Clock,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    title: "Pembayaran UKT",
    description: "Pengajuan pembayaran Uang Kuliah Tunggal dengan berbagai metode pembayaran",
    icon: Wallet,
    href: "/pengajuan?type=pembayaran_ukt",
  },
  {
    title: "Cicilan UKT",
    description: "Pengajuan cicilan pembayaran UKT dalam beberapa termin",
    icon: CreditCard,
    href: "/pengajuan?type=cicilan_ukt",
  },
  {
    title: "Penundaan UKT",
    description: "Pengajuan penundaan pembayaran UKT karena kendala finansial",
    icon: Calendar,
    href: "/pengajuan?type=penundaan_ukt",
  },
  {
    title: "Keringanan Biaya",
    description: "Pengajuan keringanan biaya kuliah untuk mahasiswa berprestasi atau kurang mampu",
    icon: BadgePercent,
    href: "/pengajuan?type=keringanan_biaya",
  },
  {
    title: "Refund / Pengembalian",
    description: "Pengajuan pengembalian dana pembayaran yang berlebih atau keliru",
    icon: RotateCcw,
    href: "/pengajuan?type=refund",
  },
  {
    title: "Layanan Lainnya",
    description: "Pengajuan dispensasi keuangan lainnya yang tidak tercakup di atas",
    icon: FileText,
    href: "/pengajuan?type=lainnya",
  },
];

const features = [
  {
    icon: Clock,
    title: "Proses Cepat",
    description: "Pengajuan diproses dalam waktu 3-5 hari kerja",
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    description: "Data Anda dilindungi dengan enkripsi standar industri",
  },
  {
    icon: CheckCircle,
    title: "Pantau Real-time",
    description: "Lacak status pengajuan Anda kapan saja",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark py-16 md:py-24">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%2F%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
          
          <div className="container relative">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl md:text-5xl font-extrabold text-primary-foreground mb-6 animate-fade-in">
                Dispensasi Keuangan
                <span className="block text-primary-foreground/90">Non-Akademik</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 animate-slide-up max-w-2xl mx-auto">
                Portal layanan digital untuk pengajuan dispensasi keuangan universitas.
                Proses mudah, cepat, dan transparan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                <Link to="/layanan">
                  <Button variant="hero" size="xl" className="w-full sm:w-auto bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    Ajukan Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/tracking">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    <Search className="mr-2 h-5 w-5" />
                    Cek Status
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Wave decoration */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
              <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
            </svg>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-background">
          <div className="container">
            <div className="grid gap-6 md:grid-cols-3">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border opacity-0 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Layanan Tersedia
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Pilih jenis layanan dispensasi keuangan yang sesuai dengan kebutuhan Anda
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  {...service}
                  delay={index + 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Sudah Pernah Mengajukan?
              </h2>
              <p className="text-muted-foreground mb-8">
                Lacak status pengajuan Anda dengan memasukkan nomor pengajuan atau email
              </p>
              <Link to="/tracking">
                <Button size="lg">
                  <Search className="mr-2 h-5 w-5" />
                  Cek Status Pengajuan
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
