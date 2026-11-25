"use client";

import { useRouter } from "next/navigation";

export default function SearchForm() {
  const router = useRouter();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get("q");
    router.push(`/products?q=${encodeURIComponent(String(q))}`);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input name="q" />
      <button>بحث</button>
    </form>
  );
}
