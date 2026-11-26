"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginValues } from "@/lib/schemas/auth";
import { useState } from "react";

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
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <input type="email" placeholder="الإيميل" {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}
      <input
        type="password"
        placeholder="كلمة المرور"
        {...register("password")}
      />
      {errors.password && <p>{errors.password.message}</p>}
      <button>دخول</button>
      {sent && <p>تم تسجيل الدخول (تجريبي)</p>}
    </form>
  );
}
