'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { germanAuthError } from '@/lib/auth-errors'

export type AuthState = { error?: string; notice?: string }

// Works in development and on the deployed site without another variable.
// A forged host cannot send the user anywhere: Supabase only honours a
// redirect that is on its own allow list.
async function siteOrigin() {
  const headerList = await headers()
  const host = headerList.get('x-forwarded-host') ?? headerList.get('host')
  const protocol = headerList.get('x-forwarded-proto') ?? 'http'

  return `${protocol}://${host}`
}

export async function signInWithGoogle() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${await siteOrigin()}/auth/callback` },
  })

  // Same channel the callback uses, so the login page has one place to show
  // what went wrong.
  if (error) {
    redirect(
      `/login?fehler=${encodeURIComponent(error.code ?? 'provider_disabled')}`,
    )
  }

  redirect(data.url)
}

export async function authenticate(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const intent = String(formData.get('intent') ?? 'signin')

  if (!email || !password) {
    return { error: 'E-Mail und Passwort sind erforderlich.' }
  }

  const supabase = await createClient()

  if (intent === 'signup') {
    // Without emailRedirectTo the confirmation link lands on the Site URL, and
    // the code in it is never exchanged — the visitor arrives signed out.
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${await siteOrigin()}/auth/callback` },
    })

    if (error) return { error: germanAuthError(error) }

    // No session means the address still has to be confirmed. Supabase answers
    // the same way for an address that already exists, which keeps the form
    // from telling a stranger who is registered.
    if (!data.session) {
      return {
        notice:
          'Wir haben dir eine E-Mail geschickt. Öffne den Link darin, dann ist dein Konto fertig.',
      }
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) return { error: germanAuthError(error) }
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

// Supabase answers the same way whether or not the address has an account, so
// the notice below must not promise that a mail was sent to this person.
export async function requestPasswordReset(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim()

  if (!email) return { error: 'Bitte gib deine E-Mail-Adresse ein.' }

  const supabase = await createClient()

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/callback?next=/passwort-neu`,
  })

  if (error) return { error: germanAuthError(error) }

  return {
    notice:
      'Falls es ein Konto mit dieser Adresse gibt, ist der Link schon unterwegs. Öffne ihn, dann kannst du ein neues Passwort setzen.',
  }
}

export async function setNewPassword(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const password = String(formData.get('password') ?? '')
  const repeat = String(formData.get('repeat') ?? '')

  if (password.length < 6) {
    return { error: 'Das Passwort braucht mindestens 6 Zeichen.' }
  }

  if (password !== repeat) {
    return { error: 'Die beiden Passwörter stimmen nicht überein.' }
  }

  const supabase = await createClient()

  // The recovery link signs the user in first, so this writes the password of
  // whoever opened it. Without that session Supabase throws
  // AuthSessionMissingError, which carries no code and would land on the
  // generic "try again" — useless on a page that cannot work without a link.
  const { data: auth } = await supabase.auth.getClaims()

  if (!auth?.claims) {
    return {
      error:
        'Der Link ist abgelaufen oder schon benutzt. Fordere einen neuen an.',
    }
  }

  const { error } = await supabase.auth.updateUser({ password })

  if (error) return { error: germanAuthError(error) }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()

  revalidatePath('/', 'layout')
  redirect('/login')
}
