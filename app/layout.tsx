import type { Metadata, Viewport } from "next";
import "@fontsource/noto-sans-thai/400.css";
import "@fontsource/noto-sans-thai/700.css";
import "./globals.css";
import { OrderProvider } from "@/components/OrderContext";

export const metadata: Metadata = {
  title: "STVC New Year Treats Mobile",
  description: "สั่งจองเบเกอรี่เทศกาลปีใหม่",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#9f1d35" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="bg-stone-200 font-sans text-stone-900">
        <OrderProvider>
          <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-cream">{children}</div>
        </OrderProvider>
      </body>
    </html>
  );
}
