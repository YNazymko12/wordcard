import type { AuthError } from '@supabase/supabase-js'

// Keyed by Supabase error codes. Anything unlisted falls back, so a message
// from the server never reaches the page unfiltered.
const MESSAGES: Record<string, string> = {
  invalid_credentials: 'E-Mail oder Passwort stimmt nicht.',
  email_not_confirmed: 'Öffne zuerst den Bestätigungslink in deiner E-Mail.',
  provider_email_needs_verification:
    'Öffne zuerst den Bestätigungslink in deiner E-Mail.',
  email_address_invalid: 'Diese E-Mail-Adresse gibt es so nicht.',
  email_address_not_authorized:
    'An diese Adresse dürfen wir nichts verschicken.',
  validation_failed: 'Bitte prüfe deine Eingaben.',
  weak_password: 'Das Passwort ist zu schwach. Nimm ein längeres.',
  same_password: 'Das ist dein bisheriges Passwort. Wähle ein anderes.',
  over_request_rate_limit: 'Zu viele Versuche. Warte ein paar Minuten.',
  over_email_send_rate_limit: 'Zu viele E-Mails. Warte ein paar Minuten.',
  signup_disabled: 'Neue Konten sind im Moment nicht möglich.',
  user_banned: 'Dieses Konto ist gesperrt.',
  otp_expired: 'Der Link ist abgelaufen. Fordere einen neuen an.',
  session_not_found:
    'Deine Sitzung ist abgelaufen. Fordere einen neuen Link an.',
  reauthentication_needed:
    'Melde dich noch einmal an, dann kannst du das Passwort ändern.',
  flow_state_expired: 'Der Link ist abgelaufen. Versuche es noch einmal.',
  flow_state_not_found: 'Der Link gilt nicht mehr. Versuche es noch einmal.',
  // "Sign in here instead" was the old wording. It is useless advice to
  // someone resetting a forgotten password, which is the common way to land
  // on these two codes.
  bad_code_verifier:
    'Öffne den Link in dem Browser, in dem du ihn angefordert hast.',
  pkce_code_verifier_not_found:
    'Öffne den Link in dem Browser, in dem du ihn angefordert hast.',
  bad_oauth_state: 'Die Anmeldung wurde unterbrochen. Versuche es noch einmal.',
  bad_oauth_callback:
    'Die Anmeldung wurde unterbrochen. Versuche es noch einmal.',
  provider_disabled: 'Diese Anmeldeart ist nicht aktiv.',
  link_invalid: 'Dieser Link ist ungültig oder schon benutzt.',
  provider_denied: 'Die Anmeldung wurde abgebrochen.',
  access_denied: 'Die Anmeldung wurde abgebrochen.',
}

const FALLBACK = 'Das hat nicht geklappt. Versuche es bitte noch einmal.'

export function authMessage(code: string | null | undefined): string {
  return (code && MESSAGES[code]) || FALLBACK
}

export function germanAuthError(error: AuthError | null): string {
  return authMessage(error?.code)
}
