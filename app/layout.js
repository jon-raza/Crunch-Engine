import './globals.css';
import { CartProvider } from './CartContext';
import Header from '@/components/Header';

export const metadata = {
  title: 'CRUNCH ENGINE',
  description: 'High-octane fast food',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}