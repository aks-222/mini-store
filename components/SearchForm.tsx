"use client";

import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";

export default function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get("q");
    router.push(`/products?q=${encodeURIComponent(String(q))}`);
  }

  return (
    <form
      role="search"
      className="flex w-full items-center gap-2 md:max-w-sm"
      onSubmit={handleSubmit}
    >
      <Input
        aria-label="البحث عن منتج"
        placeholder="البحث عن منتج"
        name="q"
        defaultValue={searchParams.get("q") ?? ""}
      />
      <Button type="submit">بحث</Button>
    </form>
  );
}
