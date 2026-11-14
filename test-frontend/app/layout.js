import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "Pahal Design - Online Test Series",
  description: "India's leading entrance preparation & mock test platform for NIFT, NID, UCEED, CEED, and NATA aspirants.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased selection:bg-blue-600 selection:text-white">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}