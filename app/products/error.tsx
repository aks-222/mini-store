"use client";
import { Button } from "@/components/ui/button";

export default function Errors({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="rounded-lg border border-dashed px-6 py-16 text-center">
        <div className="text-lg font-semibold">حصل خطأ</div>
        <div className="mt-2 text-sm text-muted-foreground">
          تعذّر تحميل المنتجات. جرّب تاني بعد لحظة.
        </div>
        <Button className="mt-6" onClick={() => retry()}>
          إعادة المحاولة
        </Button>
      </div>
    </div>
  );
}
