import { Montserrat ,Roboto } from 'next/font/google';
import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
import "./globals.css";

const montserrat = Montserrat({
  variable: '--font-montserrat',
  display: 'swap',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const roboto = Roboto({
  variable: '--font-roboto',
  display: 'swap',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});



export const metadata = {
  title: "Clixhora",
  description: "No.1 Digital Marketing Agency in Banglore",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${roboto.variable} antialiased flex flex-col min-h-screen`}
      >
      <Navbar />
        <main className="flex-grow">{children}</main>
      {/* <Footer/> */}
      </body>
    </html>
  );
}
