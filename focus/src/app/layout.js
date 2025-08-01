import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "FocusFlow - Intelligent Focus App for Students",
  description: "An intelligent, visually pleasing focus app designed specifically for college students to eliminate distractions and optimize study productivity.",
  keywords: "focus app, study app, productivity, website blocking, college students, concentration",
  authors: [{ name: "FocusFlow Team" }],
  creator: "FocusFlow",
  publisher: "FocusFlow",
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#CEB5D4' },
    { media: '(prefers-color-scheme: dark)', color: '#102B53' },
  ],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
