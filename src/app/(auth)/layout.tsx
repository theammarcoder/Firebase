import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full items-center justify-center bg-muted/40 py-12 px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}
