import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Paws & Diary - Your Virtual Pet Companion',
  description: 'A cute interactive virtual pet website designed to create emotional attachment between you and a cute digital companion named Momo.',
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
