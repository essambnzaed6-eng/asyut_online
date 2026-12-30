import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "أسيوط أونلاين | Asyut Online",
  description:
    "منصة أسيوط أونلاين للتسوق والشراء من مكان واحد",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          background: "#ffffff",
          color: "#171717",
        }}
      >
        {children}
      </body>
    </html>
  );
}
