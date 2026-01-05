import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { supabase } from "@/integrations/supabase/client";
import { dispensationTypeLabels } from "@/lib/validations";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  GraduationCap,
  FileText,
  Wallet,
  Calendar,
  MessageSquare,
  Loader2,
  Copy,
  CheckCircle2,
  Clock,
  Settings,
  PartyPopper,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type ApplicationStatus = "DIAJUKAN" | "DISETUJUI" | "DIPROSES" | "SELESAI";
type DispensationType = "pembayaran_ukt" | "cicilan_ukt" | "penundaan_ukt" | "keringanan_biaya" | "refund" | "lainnya";

interface Application {
  id: string;
  application_number: string;
  student_name: string;
  student_email: string;
  student_phone: string;
  student_nim: string | null;
  faculty: string | null;
  study_program: string | null;
  dispensation_type: DispensationType;
  amount: number | null;
  description: string;
  status: ApplicationStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

interface HistoryItem {
  id: string;
  previous_status: ApplicationStatus | null;
  new_status: ApplicationStatus;
  notes: string | null;
  created_at: string;
}

const statusSteps: ApplicationStatus[] = ["DIAJUKAN", "DISETUJUI", "DIPROSES", "SELESAI"];
const statusIcons = {
  DIAJUKAN: Clock,
  DISETUJUI: CheckCircle2,
  DIPROSES: Settings,
  SELESAI: PartyPopper,
};

const DetailPengajuan = () => {
  const { applicationNumber } = useParams<{ applicationNumber: string }>();
  const { toast } = useToast();
  const [application, setApplication] = useState<Application | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      if (!applicationNumber) return;

      try {
        const { data: appData, error: appError } = await supabase
          .from("applications")
          .select("*")
          .eq("application_number", applicationNumber)
          .maybeSingle();

        if (appError) throw appError;

        if (appData) {
          setApplication(appData as Application);

          const { data: historyData, error: historyError } = await supabase
            .from("application_history")
            .select("*")
            .eq("application_id", appData.id)
            .order("created_at", { ascending: true });

          if (historyError) throw historyError;
          setHistory(historyData as HistoryItem[] || []);
        }
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Gagal memuat data pengajuan",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplication();
  }, [applicationNumber, toast]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Tersalin!",
      description: "Nomor pengajuan telah disalin ke clipboard",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getCurrentStep = () => {
    if (!application) return 0;
    return statusSteps.indexOf(application.status);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="text-center">
            <FileText className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Pengajuan Tidak Ditemukan
            </h2>
            <p className="text-muted-foreground mb-6">
              Nomor pengajuan {applicationNumber} tidak ditemukan
            </p>
            <Link to="/tracking">
              <Button>Cari Pengajuan Lain</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-primary to-primary-dark py-10 md:py-14">
          <div className="container">
            <Link
              to="/tracking"
              className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground mb-4 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Kembali ke Pencarian
            </Link>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-primary-foreground/70 text-sm mb-1">
                  Nomor Pengajuan
                </p>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground font-mono">
                    {application.application_number}
                  </h1>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                    onClick={() => copyToClipboard(application.application_number)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <StatusBadge status={application.status} className="text-sm" />
            </div>
          </div>
        </section>

        {/* Progress Tracker */}
        <section className="py-8 bg-card border-b border-border">
          <div className="container">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              {statusSteps.map((step, index) => {
                const Icon = statusIcons[step];
                const isActive = index <= getCurrentStep();
                const isCurrent = index === getCurrentStep();

                return (
                  <div key={step} className="flex flex-col items-center relative flex-1">
                    {index > 0 && (
                      <div
                        className={`absolute top-5 -left-1/2 w-full h-0.5 ${
                          isActive ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    )}
                    <div
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isCurrent
                          ? "bg-primary text-primary-foreground shadow-glow"
                          : isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`mt-2 text-xs font-medium ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-10">
          <div className="container">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Personal Info */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-semibold text-foreground mb-4">
                    Data Pemohon
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <User className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">Nama</p>
                        <p className="font-medium text-foreground">
                          {application.student_name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="font-medium text-foreground">
                          {application.student_email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">No. HP</p>
                        <p className="font-medium text-foreground">
                          {application.student_phone}
                        </p>
                      </div>
                    </div>
                    {application.student_nim && (
                      <div className="flex items-start gap-3">
                        <GraduationCap className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-xs text-muted-foreground">NIM</p>
                          <p className="font-medium text-foreground">
                            {application.student_nim}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  {(application.faculty || application.study_program) && (
                    <div className="mt-4 pt-4 border-t border-border grid gap-4 sm:grid-cols-2">
                      {application.faculty && (
                        <div>
                          <p className="text-xs text-muted-foreground">Fakultas</p>
                          <p className="font-medium text-foreground">
                            {application.faculty}
                          </p>
                        </div>
                      )}
                      {application.study_program && (
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Program Studi
                          </p>
                          <p className="font-medium text-foreground">
                            {application.study_program}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Dispensation Details */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-semibold text-foreground mb-4">
                    Detail Pengajuan
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Jenis Dispensasi
                        </p>
                        <p className="font-medium text-foreground">
                          {dispensationTypeLabels[application.dispensation_type]}
                        </p>
                      </div>
                    </div>
                    {application.amount && (
                      <div className="flex items-start gap-3">
                        <Wallet className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-xs text-muted-foreground">Jumlah</p>
                          <p className="font-semibold text-foreground text-lg">
                            {formatCurrency(application.amount)}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">
                          Deskripsi / Alasan
                        </p>
                        <p className="text-foreground whitespace-pre-wrap">
                          {application.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Admin Notes */}
                {application.admin_notes && (
                  <div className="p-6 rounded-2xl bg-secondary/50 border border-border">
                    <h3 className="font-semibold text-foreground mb-3">
                      Catatan Admin
                    </h3>
                    <p className="text-foreground">{application.admin_notes}</p>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Timestamps */}
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-semibold text-foreground mb-4">
                    Waktu
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">Diajukan</p>
                        <p className="font-medium text-foreground">
                          {formatDate(application.created_at)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Terakhir Diperbarui
                        </p>
                        <p className="font-medium text-foreground">
                          {formatDate(application.updated_at)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* History */}
                {history.length > 0 && (
                  <div className="p-6 rounded-2xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground mb-4">
                      Riwayat Status
                    </h3>
                    <div className="space-y-4">
                      {history.map((item, index) => (
                        <div key={item.id} className="relative pl-6">
                          {index < history.length - 1 && (
                            <div className="absolute left-[9px] top-6 bottom-0 w-0.5 bg-border" />
                          )}
                          <div className="absolute left-0 top-1 w-[18px] h-[18px] rounded-full bg-primary/20 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          </div>
                          <div>
                            <StatusBadge
                              status={item.new_status}
                              showIcon={false}
                              className="text-[10px] px-2 py-0.5"
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatDate(item.created_at)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DetailPengajuan;
