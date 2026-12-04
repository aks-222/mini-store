"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginValues } from "@/lib/schemas/auth";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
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
      <Input
        type="password"
        placeholder="كلمة المرور"
        {...register("password")}
      />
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
