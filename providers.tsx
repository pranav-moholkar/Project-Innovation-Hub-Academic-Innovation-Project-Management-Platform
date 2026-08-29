'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { ToastProvider } from '@/components/ui/toast';
import { AuthProvider } from '@/lib/auth/client';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <ToastProvider>
          {children}
          <Toaster position="top-right" />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}