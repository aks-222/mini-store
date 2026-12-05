import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishListProvider } from "@/context/WishListContext";
import Link from "next/link";
import CartCount from "@/components/CartCount";
import WishListCount from "@/components/WishListCount";

const arabicSans = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "متجر | ملابس وأكسسوارات",
    template: "%s | متجر",
  },
  description:
    "متجر ملابس وأكسسوارات: تيشيرتات وقمصان وجينز وساعات وحزامات وكابات.",
};

const navLinks = [
  { href: "/products", label: "المتجر" },
  { href: "/categories", label: "الفئات" },
  { href: "/dashboard", label: "لوحة التحكم" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${arabicSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <CartProvider>
          <WishListProvider>
            <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
              <div className="mx-auto w-full max-w-6xl px-4">
                <div className="flex h-16 items-center justify-between gap-4">
                  <Link href="/" className="flex items-baseline gap-2">
                    <span className="text-lg leading-none font-semibold">
                      متجر
                    </span>
                    <span className="hidden text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase sm:inline">
                      Mini Store
                    </span>
                  </Link>

                  <nav className="hidden items-center gap-7 md:flex">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="flex items-center gap-1">
                    <Link
                      href="/login"
                      className="hidden px-3 text-sm text-muted-foreground transition-colors hover:text-foreground md:block"
                    >
                      دخول
                    </Link>
                    <WishListCount />
                    <CartCount />
                  </div>
                </div>

                <nav className="flex items-center gap-5 overflow-x-auto border-t border-border/60 py-2.5 text-xs text-muted-foreground md:hidden">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="shrink-0 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/login"
                    className="shrink-0 transition-colors hover:text-foreground"
                  >
                    دخول
                  </Link>
                </nav>
              </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="mt-16 border-t border-border/70">
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-10 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <p>© 2026 متجر — عرض تجريبي.</p>
                <p>ملابس وأكسسوارات</p>
              </div>
            </footer>
          </WishListProvider>
        </CartProvider>
      </body>
    </html>
  );
}
