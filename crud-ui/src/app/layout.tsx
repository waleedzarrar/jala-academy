import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./global.css"; // Your global styles, including Tailwind and PrimeReact themes
import { PrimeReactProvider } from 'primereact/api'; // Import PrimeReactProvider

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Management App", // Updated title
  description: "A CRUD application for product management built with Next.js, Spring Boot, PrimeReact, and Tailwind CSS.", // Updated description
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Wrap children with PrimeReactProvider */}
        <PrimeReactProvider>
          {children}
        </PrimeReactProvider>
      </body>
    </html>
  );
}