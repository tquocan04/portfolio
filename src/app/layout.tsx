// 'use client'
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Quoc An Tran\'s Portfolio',
  description: 'A deep-sea inspired studio experience built with Next.js.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#001631] min-h-screen flex flex-col justify-between">
        {children}
        <Analytics/>
        <Footer/>
      </body>
    </html>
  );
}
