"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterValues } from "@/lib/schemas/auth";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });
  const [sent, setSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function onSubmit(data: RegisterValues) {
    console.log(data);
    setSent(true);
  }

  return (
    <form
      className="flex flex-col gap-4 max-w-sm"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input {...register("name")} placeholder="الاسم" />
      {errors.name && (
        <p className="text-sm text-destructive">{errors.name.message}</p>
      )}

      <Input type="email" placeholder="الإيميل" {...register("email")} />
      {errors.email && (
        <p className="text-sm text-destructive">{errors.email.message}</p>
      )}

      <div className="relative">
        <Input
          className="pe-10"
          type={showPassword ? "text" : "password"}
          placeholder="كلمة المرور"
          {...register("password")}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute end-2 top-1/2 -translate-y-1/2"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        >
          {showPassword ? <EyeOff /> : <Eye />}
        </Button>
      </div>
      {errors.password && (
        <p className="text-sm text-destructive">{errors.password.message}</p>
      )}

      <div className="relative">
        <Input
          className="pe-10"
          type={showConfirm ? "text" : "password"}
          placeholder="اكد الباسورد"
          {...register("confirmPassword")}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute end-2 top-1/2 -translate-y-1/2"
          onClick={() => setShowConfirm((prev) => !prev)}
          aria-label={
            showConfirm ? "إخفاء تأكيد كلمة المرور" : "إظهار تأكيد كلمة المرور"
          }
        >
          {showConfirm ? <EyeOff /> : <Eye />}
        </Button>
      </div>
      {errors.confirmPassword && (
        <p className="text-sm text-destructive">
          {errors.confirmPassword.message}
        </p>
      )}

      <Button type="submit">انشاء الحساب</Button>
      {sent && (
        <p className="text-sm text-muted-foreground">
          تم انشاء الحساب (تجريبي)
        </p>
      )}
    </form>
  );
}
