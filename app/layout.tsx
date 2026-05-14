import type {Metadata} from 'next';
import { Work_Sans, Hanken_Grotesk } from 'next/font/google';
import './globals.css';

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work-sans',
  display: 'swap',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Farmbetter Global Insights',
  description: 'Real-time agricultural intelligence across active regions.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${workSans.variable} ${hankenGrotesk.variable}`}>
      <body suppressHydrationWarning className="font-body-md text-on-surface antialiased bg-background">
        {children}
      </body>
    </html>
  );
}
