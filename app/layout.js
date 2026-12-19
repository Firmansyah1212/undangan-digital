import "./globals.css";

export const metadata = {
  title: "Undangan Digital",
  description: "Undangan pernikahan digital",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
