'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { ArrowLeft, MailCheck, Send } from 'lucide-react'
import { requestPasswordReset, type AuthState } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const INITIAL: AuthState = {}

export function ResetRequestForm() {
  const [state, formAction, pending] = useActionState(
    requestPasswordReset,
    INITIAL,
  )

  if (state.notice) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-success/15 text-success">
            <MailCheck className="size-6" />
          </div>
          <p className="text-base">{state.notice}</p>
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/login" />}
          >
            <ArrowLeft data-icon="inline-start" />
            Zurück zur Anmeldung
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">E-Mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="du@beispiel.de"
              required
            />
          </div>

          {state.error && (
            <p role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          )}

          <Button type="submit" disabled={pending}>
            <Send data-icon="inline-start" />
            Link senden
          </Button>
        </form>

        <Button
          variant="ghost"
          size="sm"
          className="mt-2"
          nativeButton={false}
          render={<Link href="/login" />}
        >
          <ArrowLeft data-icon="inline-start" />
          Zurück zur Anmeldung
        </Button>
      </CardContent>
    </Card>
  )
}
