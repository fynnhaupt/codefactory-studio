import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { Geist_Mono, Inter } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import './globals.css';

const geistMonoHeading = Geist_Mono({ subsets: ['latin'], variable: '--font-heading' });

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'CodeFactory Studio',
  description:
    'Open-source, self-hosted typescript platform for orchestrating software factories through a dashboard.'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function RootLayout({ children }: LayoutProps<'/[locale]'>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full',
        'antialiased',
        'font-sans',
        inter.variable,
        geistMonoHeading.variable
      )}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
