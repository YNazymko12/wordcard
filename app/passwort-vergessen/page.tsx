import type { Metadata } from 'next'
import { ResetRequestForm } from '@/components/reset-request-form'

export const metadata: Metadata = {
  title: 'Passwort vergessen · Wortkarte',
}

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 px-4 py-12">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Passwort vergessen
        </h1>
        <p className="text-base text-muted-foreground">
          Gib deine E-Mail-Adresse ein. Wir schicken dir einen Link.
        </p>
      </div>

      <ResetRequestForm />
    </div>
  )
}
