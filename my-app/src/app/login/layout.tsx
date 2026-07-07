import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "سجل دخولك إلى منصة صنعة للخدمات المنزلية",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}