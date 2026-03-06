import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from '@/context/AppProvider'
import { AppShell } from '@/components/layout/AppShell'

export const metadata: Metadata = {
  title: 'Flowboard — Personal Productivity',
  description: 'Plan tasks, track habits, manage goals, and analyze your productivity.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  )
}
