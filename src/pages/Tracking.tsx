import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { trackingFormSchema, TrackingFormData, dispensationTypeLabels } from "@/lib/validations";
import { Search, Loader2, FileText, Calendar, User, Mail, Phone, Wallet } from "lucide-react";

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

const Tracking = () => {
  const { toast } = useToast();
  const [isSearching, setIsSearching] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const form = useForm<TrackingFormData>({
    resolver: zodResolver(trackingFormSchema),
    defaultValues: {
      search: "",
    },
  });

  const onSubmit = async (data: TrackingFormData) => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const { data: results, error } = await supabase
        .from("applications")
        .select("*")
        .or(`application_number.ilike.%${data.search}%,student_email.ilike.%${data.search}%`)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setApplications(results as Application[] || []);

      if (!results || results.length === 0) {
        toast({
          title: "Tidak Ditemukan",
          description: "Tidak ada pengajuan dengan nomor atau email tersebut",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Gagal Mencari",
        description: error.message || "Terjadi kesalahan, silakan coba lagi",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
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

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark py-12 md:py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-4 animate-fade-in">
                Cek Status Pengajuan
              </h1>
              <p className="text-primary-foreground/80 mb-8 animate-slide-up">
                Masukkan nomor pengajuan atau email untuk melihat status layanan Anda
              </p>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="flex flex-col sm:flex-row gap-3 animate-slide-up"
                >
                  <FormField
                    control={form.control}
                    name="search"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input
                            placeholder="Nomor pengajuan atau email..."
                            {...field}
                            className="h-12 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:bg-primary-foreground/20"
                          />
                        </FormControl>
                        <FormMessage className="text-primary-foreground/80 text-left mt-1" />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSearching}
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-12"
                  >
                    {isSearching ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        <Search className="mr-2 h-5 w-5" />
                        Cari
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-10">
          <div className="container">
            {hasSearched && applications.length === 0 && (
              <div className="text-center py-16">
                <FileText className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Pengajuan Tidak Ditemukan
                </h3>
                <p className="text-muted-foreground mb-6">
                  Pastikan nomor pengajuan atau email yang Anda masukkan sudah benar
                </p>
                <Link to="/layanan">
                  <Button>Ajukan Layanan Baru</Button>
                </Link>
              </div>
            )}

            {applications.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">
                  Ditemukan {applications.length} pengajuan
                </h2>

                {applications.map((app) => (
                  <Link
                    key={app.id}
                    to={`/pengajuan/${app.application_number}`}
                    className="block"
                  >
                    <div className="p-6 rounded-2xl bg-card border border-border shadow-sm card-hover">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Nomor Pengajuan
                          </p>
                          <p className="font-bold text-primary font-mono text-lg">
                            {app.application_number}
                          </p>
                        </div>
                        <StatusBadge status={app.status} />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span>{app.student_name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span className="truncate">{app.student_email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <FileText className="h-4 w-4" />
                          <span>{dispensationTypeLabels[app.dispensation_type]}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(app.created_at).split(",")[0]}</span>
                        </div>
                      </div>

                      {app.amount && (
                        <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-foreground">
                          <Wallet className="h-4 w-4 text-primary" />
                          <span className="font-semibold">
                            {formatCurrency(app.amount)}
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {!hasSearched && (
              <div className="text-center py-16">
                <Search className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Cari Pengajuan Anda
                </h3>
                <p className="text-muted-foreground">
                  Masukkan nomor pengajuan atau email untuk melihat status
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Tracking;
