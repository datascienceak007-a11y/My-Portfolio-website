import './globals.css';
import type { Metadata } from 'next';
import { Inter, Sora, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bolt.new'),
  title: 'Amit Kumar — AI/ML Engineer & Software Developer',
  description:
    'Portfolio of Amit Kumar, an AI/ML engineer and software developer building intelligent systems and real-world technology products.',
  keywords: [
    'Amit Kumar',
    'AI/ML Engineer',
    'Software Engineer',
    'Machine Learning',
    'Deep Learning',
    'Data Science',
    'Python',
    'Portfolio',
  ],
  authors: [{ name: 'Amit Kumar' }],
  openGraph: {
    title: 'Amit Kumar — AI/ML Engineer & Software Developer',
    description:
      'Portfolio of Amit Kumar, an AI/ML engineer and software developer building intelligent systems and real-world technology products.',
    type: 'website',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
        width: 1200,
        height: 630,
        alt: 'Amit Kumar — AI/ML Engineer & Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amit Kumar — AI/ML Engineer & Software Developer',
    description:
      'Portfolio of Amit Kumar, an AI/ML engineer and software developer building intelligent systems and real-world technology products.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
        width: 1200,
        height: 630,
        alt: 'Amit Kumar — AI/ML Engineer & Software Developer',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${sora.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
