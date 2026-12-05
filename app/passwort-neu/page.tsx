import type { Metadata } from 'next'
import { NewPasswordForm } from '@/components/new-password-form'

export const metadata: Metadata = {
  title: 'Neues Passwort · Wortkarte',
}

export default function NewPasswordPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 px-4 py-12">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Neues Passwort
        </h1>
        <p className="text-base text-muted-foreground">
          Wähle ein Passwort mit mindestens 6 Zeichen.
        </p>
      </div>

      <NewPasswordForm />
    </div>
  )
}
