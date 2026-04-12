import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import { ModeProvider } from '@/context/mode-provider';
import { SessionStoreProvider } from '@/lib/session-store';
import Sidebar from '@/components/sidebar';
import Topbar from '@/components/topbar';
import BottomNav from '@/components/bottom-nav';

const nunito = Nunito({ variable: '--font-nunito', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AgencyHealth',
  description: 'The space between stimulus and response.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${nunito.variable} dark h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-surface text-on-surface font-body selection:bg-secondary/20 selection:text-secondary" suppressHydrationWarning>
        <SessionStoreProvider>
          <ModeProvider>
            <Topbar />
            <div className="flex min-h-screen pt-24 pb-20 md:pb-0">
              <Sidebar />
              <main className="flex-1 px-6 md:px-12 py-8 max-w-7xl mx-auto w-full">
                {children}
              </main>
            </div>
            <BottomNav />
          </ModeProvider>
        </SessionStoreProvider>
      </body>
    </html>
  );
}
