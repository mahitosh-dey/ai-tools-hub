# How to send an AI Vault newsletter from MailerLite

Written 10 December 2026. Steps read from MailerLite's own help pages on that
date, article "How To Create And Schedule A Campaign". If a button name below
does not match what you see, MailerLite changed it, so tell me and I will
re-read the docs rather than guess.

---

## Step 0: decide the sender address first

This is the part that decides whether the email lands in an inbox or in spam.
Do not skip it.

MailerLite's domain authentication page says that because of Google and Yahoo
sender rules, "it is required to authenticate your domain if you are using a
custom domain for sending". It also says new accounts can send without
authenticating "during the 14 day trial period only". The AIvaultBlog account
is on the Free plan now, so that grace period is likely over.

### Option A: send from your Gmail address

Works today, no setup. But MailerLite's help page "The limitations of using a
free domain" says a public domain "as a sender address is not recommended",
and that it rewrites the sender. Their own example turns `john@yahoo.com` into
`john.yahoo.com@send.mailerlite.eu`.

So your 3 subscribers would see mail from `mahidey420.gmail.com@send.mailerlite.eu`.
After 5 months of silence, that is the worst possible first impression.

### Option B: send as an address on aivaultblog.com

This is free. You do not need a paid business mailbox, which was the thing you
were worried about.

Two separate pieces, and people confuse them:

| What you want | What does it | Cost |
|---|---|---|
| Send as `hello@aivaultblog.com` | MailerLite domain authentication (SPF, DKIM and a TXT record in your Cloudflare DNS) | Free |
| Receive replies to that address | Cloudflare Email Routing, forwarding to your Gmail | Free |

**Sending does not need a mailbox.** Authentication is just DNS records. You
already control the DNS because the site runs on Cloudflare.

**Receiving is the separate free piece.** Cloudflare's docs list inbound
Email Routing as "Unlimited" on both the Free and Paid Workers plans. It
receives and forwards only. It cannot send, so it does not replace MailerLite.

**One trap to avoid.** Both want DNS records on your root domain. Cloudflare's
docs say: "If you have existing SPF records, merge them". You must end up with
**one** SPF TXT record containing both includes, not two SPF records. Two SPF
records is a misconfiguration and will hurt delivery. DKIM is fine, because
the two services use different selector names and do not collide.

**Recommendation: Option B.** It costs nothing, it takes about a day because
DNS records can take up to 24 hours to propagate, and this is the one email
where first impressions actually matter.

---

## Step 1: write the campaign

1. In the left sidebar click **Campaigns**.
2. Click **Create**.
3. Choose **Regular campaign**. MailerLite's docs warn the type "cannot be
   changed once the campaign is created", so get this one right.
4. Choose **Start from scratch**.
5. Choose an editor. The docs say "we recommend using the Drag & drop editor".
   For a plain text style letter like ours, the **Simple editor** is a better
   fit and much faster. Either works.
6. Paste the body from `newsletter/2026-12-10-first-email.md`. Paste only the
   part under "## Body", not my notes to you.
7. Click **Done editing**.

## Step 2: fill in the campaign details

This screen asks for:

| Field | What to put |
|---|---|
| Name | `Newsletter 001` (internal only, subscribers never see it) |
| Subject | `You signed up months ago and I sent you nothing` |
| Sender | Your chosen address from Step 0, and the name `Mahitosh at AI Vault` |
| Preheader | `Five months of silence, then the three things I found this week.` |
| Recipients | Click **Select recipients** and choose all subscribers |

Then click **Continue**.

## Step 3: check it before it goes

You land on the **Send or schedule** page. Use these, in this order:

1. **Preview.** Read the whole thing on desktop and mobile.
2. **Send a test.** Your own address is already on the subscriber list, so send
   the test to yourself and open it in real Gmail.
3. **Check the unsubscribe link exists.** MailerLite's help pages do not
   actually state whether it inserts one automatically, so I will not promise
   you it does. Look for it in the test email. The email promises it, and the
   law requires it. If it is missing, add it before sending.
4. **Click every link.** There are three blog links in the draft.

## Step 4: send

Click **Send now**.

Afterwards the campaign moves from **Outbox** to **Sent**. The docs say a sent
campaign "can no longer be edited, except for changing links". If you need to
stop it in the first moments, go to **Outbox**, then **More**, then
**Cancel sending**.

---

## Free plan limits, so you know where the ceiling is

From MailerLite's pricing page, read 10 December 2026:

- **250 subscribers.** Going over pauses campaign sending and new imports.
- **2,500 emails a month.** Going over pauses sending for the rest of the month.

At 4 subscribers and one weekly email you are using about 16 emails a month.
You will hit the subscriber cap long before the email cap, and 250 is a real
number to keep in mind if the newsletter ever works.

---

## What I cannot do

I have no access to your MailerLite account and cannot send this or any other
campaign for you. Every step above is yours to click. I can rewrite the draft,
re-read the docs, and check anything you are unsure about.

---

## What actually happened on 10 December 2026, and the trap to avoid

The domain authenticated on the first attempt for two records out of three.
Writing down the third, because it will happen again.

**The three records, as MailerLite gave them:**

| Step | Type | Name | Value |
|---|---|---|---|
| 1 | CNAME | `litesrv._domainkey` | `litesrv._domainkey.mlsend.com` |
| 2 | TXT | `@` | `v=spf1 include:_spf.mlsend.com include:_spf.mx.cloudflare.net ~all` |
| 3 | TXT | `@` | `mailerlite-domain-verification=b20126f6ef4047707e85e80ed2486d9abb1ff655` |

**MailerLite merged the SPF record itself.** It detected the existing
Cloudflare Email Routing include and handed over a combined value. Its own
Cloudflare help page says to delete other SPF records because theirs "will
cover all of your services", which would have broken Cloudflare Email
Routing. The product did the right thing and the documentation did not. Trust
the value on screen, not that page.

**The trap: pasting the DKIM name silently fails.**

The DKIM CNAME was added, appeared in the Cloudflare record list, survived a
page refresh, and was still never published. Both of Cloudflare's own
authoritative nameservers returned NXDOMAIN for it, as did 1.1.1.1, 8.8.8.8
and 9.9.9.9. Deleting and re-adding it by pasting again changed nothing.

The cause was almost certainly an invisible character arriving with the
pasted value from MailerLite's Copy button. The Name column in Cloudflare's
list truncates to `litesrv._domainkey.aivault...`, so a corrupted name looks
identical to a correct one. **Typing both fields by hand fixed it
immediately.**

So: type the DKIM name and target by hand. Do not use the Copy button for
those two fields.

**How to check it worked, without trusting any dashboard:**

```sh
dig +short CNAME litesrv._domainkey.aivaultblog.com @evan.ns.cloudflare.com
dig +short TXT aivaultblog.com @1.1.1.1 | grep -c "v=spf1"   # must print 1
dig +short TXT aivaultblog.com @1.1.1.1 | grep -i mailerlite
```

The green ticks beside each step in MailerLite only record that you clicked
"I added the record". They are not a check of anything. The real check is the
status badge, which went from "Needs authentication" to "Authentication in
process" to "Authenticated".

**Leftovers found in the DNS while doing this.** Not blocking, worth cleaning
up one day: Brevo (`brevo-code` TXT, `brevo1` and `brevo2` DKIM CNAMEs, `img`
and `r` CNAMEs), Resend and Amazon SES (`resend._domainkey`, and `send`
carrying both an MX and its own SPF), and two `_vercel` verification records
from the host the site left in November. The DMARC record still mails its
reports to Brevo.
