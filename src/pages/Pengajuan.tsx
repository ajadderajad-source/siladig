import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  applicationFormSchema,
  ApplicationFormData,
  dispensationTypeLabels,
} from "@/lib/validations";
import type { Database } from "@/integrations/supabase/types";
import { Loader2, CheckCircle2, Copy, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type DispensationType = Database["public"]["Enums"]["dispensation_type"];

const validDispensationTypes: DispensationType[] = [
  "pembayaran_ukt",
  "cicilan_ukt",
  "penundaan_ukt",
  "keringanan_biaya",
  "refund",
  "lainnya",
];

const Pengajuan = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const defaultTypeParam = searchParams.get("type");
  const defaultType = validDispensationTypes.includes(defaultTypeParam as DispensationType)
    ? (defaultTypeParam as DispensationType)
    : undefined;

  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      student_name: "",
      student_email: "",
      student_phone: "",
      student_nim: "",
      faculty: "",
      study_program: "",
      dispensation_type: defaultType,
      amount: undefined,
      description: "",
    },
  });

  const onSubmit = async (data: ApplicationFormData) => {
    setIsSubmitting(true);
    try {
      const { data: result, error } = await supabase
        .from("applications")
        .insert({
          student_name: data.student_name,
          student_email: data.student_email,
          student_phone: data.student_phone,
          student_nim: data.student_nim || null,
          faculty: data.faculty || null,
          study_program: data.study_program || null,
          dispensation_type: data.dispensation_type,
          amount: data.amount || null,
          description: data.description,
        })
        .select("application_number")
        .single();

      if (error) throw error;

      setSubmitSuccess(result.application_number);
      toast({
        title: "Pengajuan Berhasil!",
        description: `Nomor pengajuan Anda: ${result.application_number}`,
      });
    } catch (error: any) {
      toast({
        title: "Gagal Mengirim",
        description: error.message || "Terjadi kesalahan, silakan coba lagi",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Tersalin!",
      description: "Nomor pengajuan telah disalin ke clipboard",
    });
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-12">
          <div className="container max-w-lg">
            <div className="text-center p-8 rounded-2xl bg-card border border-border shadow-lg animate-scale-in">
              <div className="mx-auto w-16 h-16 rounded-full bg-status-completed/10 flex items-center justify-center mb-6">
                <CheckCircle2 className="h-8 w-8 text-status-completed" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Pengajuan Berhasil!
              </h1>
              <p className="text-muted-foreground mb-6">
                Simpan nomor pengajuan berikut untuk memantau status layanan Anda
              </p>
              
              <div className="p-4 rounded-xl bg-muted mb-6">
                <p className="text-xs text-muted-foreground mb-1">Nomor Pengajuan</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl font-bold text-primary font-mono">
                    {submitSuccess}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => copyToClipboard(submitSuccess)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/tracking" className="flex-1">
                  <Button className="w-full">
                    Cek Status Pengajuan
                  </Button>
                </Link>
                <Link to="/" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Kembali ke Beranda
                  </Button>
                </Link>
              </div>
            </div>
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
              to="/layanan"
              className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground mb-4 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Kembali ke Daftar Layanan
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground animate-fade-in">
              Form Pengajuan
            </h1>
            <p className="text-primary-foreground/80 mt-2 animate-slide-up">
              {defaultType && dispensationTypeLabels[defaultType]
                ? dispensationTypeLabels[defaultType]
                : "Dispensasi Keuangan Non-Akademik"}
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="py-10">
          <div className="container max-w-2xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Info */}
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                  <h2 className="font-semibold text-foreground mb-4">
                    Data Pribadi
                  </h2>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="student_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama Lengkap *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Masukkan nama lengkap"
                              {...field}
                              className="input-focus"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="student_email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="email@example.com"
                                {...field}
                                className="input-focus"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="student_phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nomor HP *</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="08xxxxxxxxxx"
                                {...field}
                                className="input-focus"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Academic Info */}
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                  <h2 className="font-semibold text-foreground mb-4">
                    Data Akademik (Opsional)
                  </h2>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="student_nim"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>NIM</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Nomor Induk Mahasiswa"
                              {...field}
                              className="input-focus"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="faculty"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Fakultas</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Nama fakultas"
                                {...field}
                                className="input-focus"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="study_program"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Program Studi</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Nama program studi"
                                {...field}
                                className="input-focus"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Dispensation Details */}
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                  <h2 className="font-semibold text-foreground mb-4">
                    Detail Pengajuan
                  </h2>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="dispensation_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Jenis Dispensasi *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="input-focus">
                                <SelectValue placeholder="Pilih jenis dispensasi" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.entries(dispensationTypeLabels).map(
                                ([value, label]) => (
                                  <SelectItem key={value} value={value}>
                                    {label}
                                  </SelectItem>
                                )
                              )}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Jumlah (Rp)</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Contoh: 5000000"
                              {...field}
                              className="input-focus"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Deskripsi / Alasan *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Jelaskan alasan pengajuan dispensasi keuangan Anda secara detail..."
                              rows={5}
                              {...field}
                              className="input-focus resize-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    "Kirim Pengajuan"
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Dengan mengirim pengajuan ini, Anda menyatakan bahwa data yang
                  diberikan adalah benar dan dapat dipertanggungjawabkan.
                </p>
              </form>
            </Form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pengajuan;
