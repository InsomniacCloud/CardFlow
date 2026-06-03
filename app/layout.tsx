import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CardFlow Dashboard',
  description: 'Editable CardFlow dashboard UI for analytics and team management.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
