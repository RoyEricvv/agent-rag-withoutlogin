'use client';

import './globals.css';
import type { ReactNode } from 'react';
import { useState } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <html lang="es" suppressHydrationWarning>
      <body className="flex h-screen bg-gray-50">
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-neutral-900 text-white transition-all duration-300 ease-in-out relative`}>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute top-4 right-4 p-2 hover:bg-neutral-800 rounded-lg transition-colors"
            title={sidebarCollapsed ? 'Expandir sidebar' : 'Minimizar sidebar'}
          >
            <svg 
              className={`w-5 h-5 transition-transform duration-300 ${sidebarCollapsed ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="p-4">
            {!sidebarCollapsed && (
              <h1 className="text-xl font-semibold">Nutrisport</h1>
            )}
            {sidebarCollapsed && (
              <div className="flex justify-center">
                <span className="text-2xl font-bold">N</span>
              </div>
            )}
          </div>
        </aside>
        
        <main className="flex-1 overflow-auto bg-gray-100 p-6">
          {children}
        </main>
      </body>
    </html>
  );
}