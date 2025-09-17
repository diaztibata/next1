import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Mi App con Next.js",
  description: "Demo con menú y dos páginas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-gray-100 font-sans">
        <nav className="bg-blue-600 text-white p-4 flex gap-4">
          <Link href="/">Inicio</Link>
          <Link href="/about">Acerca de</Link>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
