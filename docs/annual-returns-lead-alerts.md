# Annual Returns lead alerts

After a lead is saved by `app/api/annual-returns/request-check/route.ts`,
`lib/annual-returns/lead-alerts.ts` sends:

1. Internal alert direct to `COMPLIANCE_ALERT_DIRECT_EMAIL` (default
   budutech1@gmail.com), plus a separate copy to
   `COMPLIANCE_ALERT_COPY_EMAIL` (default compliance@budutech.app),
   subject `New Annual Returns lead: {reference}`. Sender documents no
   CC field, so the copy is a second send. Direct delivery avoids the
   Cloudflare forwarding hop that did not deliver the 18 Dec 2026
   TEST 5 alert to budutech1@gmail.com.
2. Client confirmation, only when the lead chose email contact. WhatsApp
   leads get no email. Neither email claims a CAC filing status or
   deadline; the client email states BuduTech is not CAC.

Provider: Sender transactional API, `POST https://api.sender.net/v2/message/send`.
budutech.app is already authenticated in Sender (SPF/DKIM/DMARC). The lead
is never added to a Sender marketing list by this code, regardless of
marketing consent.

## Vercel environment variables (Production)

| Variable | Required | Value |
| --- | --- | --- |
| `SENDER_API_TOKEN` | Yes | Sender API access token (Account settings → API access tokens). Secret: set in Vercel only, never in chat or code. |
| `COMPLIANCE_ALERT_DIRECT_EMAIL` | No | Defaults to budutech1@gmail.com. Primary internal alert, sent direct, no forwarding hop |
| `COMPLIANCE_ALERT_COPY_EMAIL` | No | Defaults to compliance@budutech.app. Separate copy send. Legacy `COMPLIANCE_ALERT_EMAIL`, if still set, is used as this copy address only |
| `COMPLIANCE_FROM_EMAIL` | No | Defaults to compliance@budutech.app; must stay on the Sender-verified domain |
| `COMPLIANCE_ALERT_FROM_EMAIL` | No | Defaults to info@budutech.app. The internal alert and its copy are sent from this address, never from a recipient address to itself. Sender returned 400 for that self-send on 18 Dec 2026; self-send is the leading explanation, not proven, because the old code discarded Sender's error body |
| `COMPLIANCE_FROM_NAME` | No | Defaults to BuduTech Services Limited |

Without `SENDER_API_TOKEN`, leads still save and the form still returns the
reference; the server log records `not_configured`. Email failure likewise
never fails the form. Logs carry reference and outcome, plus Sender's error message on
failure with emails, phone-like numbers, quoted strings and long tokens stripped. A
free-text name echoed by Sender could still appear in that short log line.

## Test after merge + env set

1. Submit a clearly marked TEST lead with email contact: lead saved,
   internal alert received, client confirmation received.
2. Submit a TEST lead with WhatsApp contact: lead saved, internal alert
   received, no client email.
3. Temporarily unset the token in Preview: lead saved, reference returned,
   log shows `not_configured`.
