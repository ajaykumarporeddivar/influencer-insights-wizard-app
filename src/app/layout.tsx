import { Inter } from 'next/font/google';

export const metadata = {
  title: 'Influencer Insights Wizard',
  description: 'A micro-SaaS product for influencer discovery, partnership management, and campaign tracking.',
  keywords: 'influencer marketing, influencer discovery, campaign tracking',
};

const inter = Inter();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white`}>
        <div className="fixed top-0 left-0 right-0 bg-accent text-white p-2 text-center">
          ⚡ Demo Mode — Influencer Insights Wizard built by NEXUS OS
        </div>
        {children}
      </body>
    </html>
  );
}