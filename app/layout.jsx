import '../styles/globals.css';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'GatiMitra — Fast Food, Parcel & Ride Delivery',
  description: 'Fast, Safe & Reliable Deliveries. Food • Parcel • Person — One platform for all local deliveries.',
  metadataBase: new URL('https://gatimitra.com'),
  robots: 'index, follow',
  openGraph: {
    title: 'GatiMitra — Fast Food, Parcel & Ride Delivery',
    description: 'Fast, Safe & Reliable Deliveries. One platform for all.',
    type: 'website',
    url: 'https://gatimitra.com',
    siteName: 'GatiMitra',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GatiMitra',
    description: 'Fast Food, Parcel & Ride Delivery',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FF4D4D" />
        <link rel="icon" href="/favicon.ico" />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('dark');localStorage.setItem('darkMode','true');`,
          }}
        />
      </head>
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  );
}
