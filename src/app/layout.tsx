import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import { SettingsProvider } from '@/context/SettingsContext';

export const metadata: Metadata = {
  title: 'Siddhi Electronics & Appliance Repair | Doorstep Repair Service',
  description: 'Fast, reliable single-owner doorstep repair services for Refrigerator, Washing Machine, AC, Microwave, LED TV, Water Purifier, Geyser & more. 100% genuine spare parts.',
  keywords: [
    'appliance repair',
    'refrigerator repair',
    'washing machine repair',
    'AC repair',
    'TV repair',
    'doorstep appliance repair',
    'water purifier repair',
    'microwave repair'
  ],
  openGraph: {
    title: 'Siddhi Electronics & Appliance Repair | Doorstep Repair Service',
    description: 'Fast, reliable single-owner doorstep repair services for Refrigerator, Washing Machine, AC, Microwave, LED TV & more.',
    url: 'https://siddhielectronics.com',
    siteName: 'Siddhi Electronics',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <LocalBusinessSchema />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <SettingsProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SettingsProvider>
      </body>
    </html>
  );
}
