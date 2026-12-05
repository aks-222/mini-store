import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-16 md:py-20">
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        الحساب
      </p>
      <h1 className="mt-3 text-3xl font-semibold md:text-4xl">انشئ حسابك</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        واجهة تجريبية — البيانات مش بتتحفظ.
      </p>

      <div className="mt-8">
        <RegisterForm />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        عندك حساب؟{" "}
        <Link
          href="/login"
          className="font-medium text-foreground underline underline-offset-4"
        >
          دخول
        </Link>
      </p>
    </div>
  );
}
