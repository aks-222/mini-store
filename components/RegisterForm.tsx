"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterValues } from "@/lib/schemas/auth";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });
  const [sent, setSent] = useState(false);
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
      <Input
        type="password"
        placeholder="كلمة المرور"
        {...register("password")}
      />
      {errors.password && (
        <p className="text-sm text-destructive">{errors.password.message}</p>
      )}
      <Input
        type="password"
        placeholder="اكد الباسورد"
        {...register("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p className="text-sm text-destructive">
          {errors.confirmPassword.message}
        </p>
      )}
      <Button type="submit">انشاء الحساب</Button>
      {sent && (
        <p className="text-sm text-muted-foreground">تم انشاء الحساب(تجريبي)</p>
      )}
    </form>
  );
}
