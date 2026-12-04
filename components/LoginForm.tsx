"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginValues } from "@/lib/schemas/auth";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
  const [showPass, setShowPass] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });
  const [sent, setSent] = useState(false);
  function onSubmit(data: LoginValues) {
    console.log(data);
    setSent(true);
  }
  return (
    <form
      className="flex flex-col gap-4 max-w-sm"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input type="email" placeholder="الإيميل" {...register("email")} />
      {errors.email && (
        <p className="text-sm text-destructive">{errors.email.message}</p>
      )}
      <div className="relative">
        <Input
          className="pe-10"
          type={showPass ? "text" : "password"}
          placeholder="كلمة المرور"
          {...register("password")}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute end-2 top-1/2 -translate-y-1/2"
          onClick={() => setShowPass((prev) => !prev)}
          aria-label={!showPass ? "إظهار كلمة المرور" : "إخفاء كلمة المرور"}
        >
          {!showPass ? <Eye /> : <EyeOff />}
        </Button>
      </div>

      {errors.password && (
        <p className="text-sm text-destructive">{errors.password.message}</p>
      )}
      <Button type="submit">دخول</Button>
      {sent && (
        <p className="text-sm text-muted-foreground">
          تم تسجيل الدخول (تجريبي)
        </p>
      )}
    </form>
  );
}
