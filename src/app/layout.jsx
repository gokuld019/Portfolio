import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Gokul D | Full Stack Developer — React.js, Next.js, Node.js, MySQL",
  description:
    "Gokul D is a Full Stack Developer with 2+ years of experience building CRM, HRM, Real Estate, and business automation platforms using React.js, Next.js, Node.js, Express.js, and MySQL.",
  keywords: [
    "Gokul D",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Chennai Developer",
  ],
  authors: [{ name: "Gokul D" }],
  openGraph: {
    title: "Gokul D | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React.js, Next.js, Node.js, and MySQL — CRM, HRM, and Real Estate platforms.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
