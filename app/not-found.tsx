import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-4 py-24 md:py-32">
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        خطأ 404
      </p>
      <h1 className="mt-6 max-w-2xl text-4xl leading-[1.15] font-semibold md:text-6xl">
        الصفحة مش موجودة.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
        يمكن الرابط اتغيّر أو الصفحة اتشالت. جرّب ترجع للرئيسية أو تتفرج على
        المنتجات.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          رجوع للرئيسية
        </Link>
        <Link
          href="/products"
          className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          تصفح المنتجات
        </Link>
      </div>
    </div>
  );
}
