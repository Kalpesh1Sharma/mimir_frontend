import "./globals.css";

export const metadata = {
  title: "Mimir",
  description: "Wisdom of the Nine Realms",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
