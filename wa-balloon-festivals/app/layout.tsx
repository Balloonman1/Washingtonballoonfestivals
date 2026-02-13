import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Washington Balloon Festivals | Seattle Ballooning',
  description: 'Complete guide to hot air balloon festivals and glows in Washington State. Live status updates, booking, and spectator information.',
  keywords: 'Washington balloon festivals, hot air balloons, Winthrop, Walla Walla, Prosser, balloon glows, Pacific Northwest',
  openGraph: {
    title: 'Washington Balloon Festivals',
    description: 'Complete guide to hot air balloon festivals in Washington State',
    type: 'website',
  },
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
