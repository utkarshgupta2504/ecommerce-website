import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/store/cart";
import { Header } from "@/components/ui";
import { SiteActions } from "@/components/site-actions";
import { ToastProvider } from "@/components/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FlowAutomate Shop",
  description: "Mini e-commerce dashboard assignment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Early theme init to avoid FOUC and ensure loaders render with correct theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try {
              const KEY = 'ea.theme.v1';
              const saved = localStorage.getItem(KEY);
              const pref = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              const theme = saved === 'dark' || saved === 'light' ? saved : pref;
              if (theme === 'dark') document.documentElement.classList.add('dark');
              else document.documentElement.classList.remove('dark');
            } catch(_) {} })();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground min-h-screen antialiased`}
      >
        <ThemeProvider>
          <ToastProvider>
            <CartProvider>
              <SiteChrome>{children}</SiteChrome>
            </CartProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header>
        <SiteActions />
      </Header>
      {children}
    </>
  );
}
