import '../styles/globals.css';
import { Poppins } from 'next/font/google';
import Head from 'next/head';

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'GatiMitra — Fast food , Parcel delivery and Safe riding service',
  description: 'Fast, Safe & Reliable Deliveries. Food • Parcel • Person — One platform for all local deliveries.',
  metadataBase: new URL('https://gatimitra.com'),
  robots: 'index, follow',
  openGraph: {
    title: 'GatiMitra — Fast food , Parcel delivery and Safe riding service',
    description: 'Fast, Safe & Reliable Deliveries. One platform for all.',
    type: 'website',
    url: 'https://gatimitra.com',
    siteName: 'GatiMitra',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GatiMitra',
    description: 'Fast food , Parcel delivery and Safe riding service',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FF4D4D" />
        <link rel="icon" href="/favicon-192.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon-192.svg" />
        <link rel="shortcut icon" href="/favicon-192.svg" />
        {/* Font Awesome CDN */}
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" 
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const darkMode = localStorage.getItem('darkMode');
                if (darkMode === 'true' || (!darkMode && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                  localStorage.setItem('darkMode', 'true');
                } else {
                  document.documentElement.classList.remove('dark');
                  localStorage.setItem('darkMode', 'false');
                }
              })();
            `,
          }}
        />
      </head>
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  );
}