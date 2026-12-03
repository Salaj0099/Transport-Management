import './globals.css';
import type { Metadata } from 'next';
import CompanyPicker from '@/components/layout/CompanyPicker';
import { ThemeProvider } from 'next-themes';

export const metadata: Metadata = {
  title: 'Transport Management Portal',
  description: 'Vehicle management system with bluebook, insurance and guarantee tracking',
  descriptionAlt: 'Transport Management Portal for vehicle management',
  themeColor: '#0f172a',
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans antialiased">
        <div className="min-h-screen flex flex-col">
          <CompanyPicker />
          <ThemeProvider attribute="class" enableSystem={true}>
            <div className="flex-1 flex flex-col">
              <header className="bg-white dark:bg-gray-800 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between h-16">
                    <div className="flex items-center">
                      <span className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Transport Management
                      </span>
                    </div>
                    <div className="flex items-center">
                      <button className="btn btn-sm btn-primary">
                        Sign In
                      </button>
                    </div>
                  </div>
                </div>
              </header>

              <main className="flex-1">
                {children}
              </main>

              <footer className="bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        © 2026 Transport Management. All rights reserved.
                      </p>
                    </div>
                    <div className="flex space-x-4">
                      <a href="#" className="text-gray-500 hover:text-gray-700">Privacy</a>
                      <a href="#" className="text-gray-500 hover:text-gray-700">Terms</a>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}