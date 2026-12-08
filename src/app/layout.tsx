import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ADIG Consulting Services | Auto Grid Design Industrialization Group",
  description:
    "Concept to Mass Production — Elite automotive engineering, driveline systems design, FEA validation, proto manufacturing, and powerpack overhauling headquartered in Nagpur, India.",
  keywords: [
    "ADIG Consulting Services",
    "Auto Grid Design Industrialization Group",
    "Driveline Systems Design",
    "Vehicle Repowering",
    "Gear Transmission Architecture",
    "Agri Axles",
    "Off-Highway Axle Design",
    "EV Autonomous Tractor",
    "Nagpur",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white text-slate-700 antialiased selection:bg-[#c20000]/15 selection:text-[#c20000]">
        {children}
      </body>
    </html>
  );
}
