import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-16 md:py-24">
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        الحساب
      </p>
      <h1 className="mt-3 text-3xl font-semibold md:text-4xl">تسجيل الدخول</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        واجهة تجريبية — البيانات مش بتتحفظ.
      </p>

      <div className="mt-8">
        <LoginForm />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        معندكش حساب؟{" "}
        <Link
          href="/register"
          className="font-medium text-foreground underline underline-offset-4"
        >
          انشئ حساب
        </Link>
      </p>
    </div>
  );
}
