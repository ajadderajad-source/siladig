import { z } from "zod";

export const applicationFormSchema = z.object({
  student_name: z
    .string()
    .trim()
    .min(3, { message: "Nama minimal 3 karakter" })
    .max(100, { message: "Nama maksimal 100 karakter" }),
  student_email: z
    .string()
    .trim()
    .email({ message: "Format email tidak valid" })
    .max(255, { message: "Email maksimal 255 karakter" }),
  student_phone: z
    .string()
    .trim()
    .min(10, { message: "Nomor HP minimal 10 digit" })
    .max(15, { message: "Nomor HP maksimal 15 digit" })
    .regex(/^[0-9+\-\s]+$/, { message: "Format nomor HP tidak valid" }),
  student_nim: z
    .string()
    .trim()
    .min(5, { message: "NIM minimal 5 karakter" })
    .max(20, { message: "NIM maksimal 20 karakter" })
    .optional()
    .or(z.literal("")),
  faculty: z
    .string()
    .trim()
    .max(100, { message: "Fakultas maksimal 100 karakter" })
    .optional()
    .or(z.literal("")),
  study_program: z
    .string()
    .trim()
    .max(100, { message: "Program Studi maksimal 100 karakter" })
    .optional()
    .or(z.literal("")),
  dispensation_type: z.enum([
    "pembayaran_ukt",
    "cicilan_ukt",
    "penundaan_ukt",
    "keringanan_biaya",
    "refund",
    "lainnya",
  ], { required_error: "Pilih jenis dispensasi" }),
  amount: z
    .string()
    .optional()
    .transform((val) => (val ? parseFloat(val.replace(/[^0-9.]/g, "")) : undefined)),
  description: z
    .string()
    .trim()
    .min(20, { message: "Deskripsi minimal 20 karakter" })
    .max(2000, { message: "Deskripsi maksimal 2000 karakter" }),
});

export type ApplicationFormData = z.infer<typeof applicationFormSchema>;

export const trackingFormSchema = z.object({
  search: z
    .string()
    .trim()
    .min(3, { message: "Masukkan minimal 3 karakter" })
    .max(100, { message: "Maksimal 100 karakter" }),
});

export type TrackingFormData = z.infer<typeof trackingFormSchema>;

export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .email({ message: "Format email tidak valid" }),
  password: z
    .string()
    .min(6, { message: "Password minimal 6 karakter" }),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;

export const registerFormSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(3, { message: "Nama minimal 3 karakter" })
    .max(100, { message: "Nama maksimal 100 karakter" }),
  email: z
    .string()
    .trim()
    .email({ message: "Format email tidak valid" }),
  password: z
    .string()
    .min(6, { message: "Password minimal 6 karakter" }),
  confirm_password: z
    .string()
    .min(6, { message: "Konfirmasi password minimal 6 karakter" }),
}).refine((data) => data.password === data.confirm_password, {
  message: "Password tidak cocok",
  path: ["confirm_password"],
});

export type RegisterFormData = z.infer<typeof registerFormSchema>;

export const dispensationTypeLabels: Record<string, string> = {
  pembayaran_ukt: "Pembayaran UKT",
  cicilan_ukt: "Cicilan UKT",
  penundaan_ukt: "Penundaan UKT",
  keringanan_biaya: "Keringanan Biaya",
  refund: "Refund / Pengembalian",
  lainnya: "Lainnya",
};

export const statusLabels: Record<string, string> = {
  DIAJUKAN: "Diajukan",
  DISETUJUI: "Disetujui",
  DIPROSES: "Diproses",
  SELESAI: "Selesai",
};
