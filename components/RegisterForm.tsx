"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterValues } from "@/lib/schemas/auth";
import { useState } from "react";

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
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="الاسم"></input>
      {errors.name && <p>{errors.name.message}</p>}
      <input type="email" placeholder="الإيميل" {...register("email")}></input>
      {errors.email && <p>{errors.email.message}</p>}
      <input
        type="password"
        placeholder="كلمة المرور"
        {...register("password")}
      ></input>
      {errors.password && <p>{errors.password.message}</p>}
      <input
        type="password"
        placeholder="اكد الباسورد"
        {...register("confirmPassword")}
      ></input>
      {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      <button>انشاء الحساب</button>
      {sent && <p>تم انشاء الحساب(تجريبي)</p>}
    </form>
  );
}
