import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/20">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold">SILADIG</h3>
                <p className="text-xs text-primary-foreground/70">
                  Sistem Layanan Digital Universitas
                </p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Portal layanan dispensasi keuangan non-akademik untuk memudahkan
              proses pengajuan dan pemantauan status layanan.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Kontak</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>keuangan@universitas.ac.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(021) 123-4567</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  Gedung Rektorat Lt. 2<br />
                  Jl. Universitas No. 1
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Jam Operasional</h4>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <p>Senin - Jumat: 08:00 - 16:00</p>
              <p>Sabtu: 08:00 - 12:00</p>
              <p>Minggu & Libur: Tutup</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>© 2024 SILADIG - Sistem Layanan Digital Universitas. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
