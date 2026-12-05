'use client'

import { useActionState, useState } from 'react'
import { Eye, EyeOff, KeyRound } from 'lucide-react'
import { setNewPassword, type AuthState } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'

const INITIAL: AuthState = {}

export function NewPasswordForm() {
  const [state, formAction, pending] = useActionState(setNewPassword, INITIAL)
  const [visible, setVisible] = useState(false)

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Neues Passwort</Label>
            <InputGroup>
              <InputGroupInput
                id="password"
                name="password"
                type={visible ? 'text' : 'password'}
                autoComplete="new-password"
                minLength={6}
                required
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => setVisible((shown) => !shown)}
                  aria-label={
                    visible ? 'Passwort verbergen' : 'Passwort anzeigen'
                  }
                >
                  {visible ? <EyeOff /> : <Eye />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="repeat">Noch einmal</Label>
            <InputGroup>
              <InputGroupInput
                id="repeat"
                name="repeat"
                type={visible ? 'text' : 'password'}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </InputGroup>
          </div>

          {state.error && (
            <p role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          )}

          <Button type="submit" disabled={pending}>
            <KeyRound data-icon="inline-start" />
            Passwort speichern
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
