import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({ error: "الإيميل غير صحيح" }),
  password: z.string().min(8, "كلمة المرور 8 حروف على الأقل"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(2, "اسم من حرفين او اكثر"),
    email: z.email({ error: "الإيميل غير صحيح" }),
    password: z.string().min(8, "كلمة المرور 8 حروف على الأقل"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  });

export type RegisterValues = z.infer<typeof registerSchema>;
