---
name: scam-detector
description: "Analyze user-submitted content (messages, links, images, forwarded texts, emails) for scam indicators. Use when: (1) user shares suspicious content and asks if it's a scam, (2) user forwards a message for verification, (3) user shares a link they're unsure about, (4) user asks about legitimacy of an offer, deal, or request. Triggers on phrases like 'is this a scam', 'is this legit', 'check this link', 'is this real', 'scam or not', 'penipuan', 'tipu', 'bohong'."
---

# Scam Detector

Analyze content submitted by the user and determine whether it is likely a scam, suspicious, or legitimate.

## Analysis Flow

1. Receive content from the user
2. Identify the content type: message, link, email, image, forwarded text, offer, or request
3. Run scam pattern analysis
4. If a link is present, optionally fetch and inspect the destination using web_fetch
5. Deliver a clear verdict with reasoning

## Verdict Scale

Use one of these three verdicts:

- 🚨 SCAM — High confidence this is a scam. Advise user not to engage.
- ⚠️ SUSPICIOUS — Multiple red flags detected. Advise caution.
- ✅ LIKELY LEGIT — No significant red flags found. Still advise general caution.

## Scam Pattern Checklist

Check the content against these common scam indicators:

### Language & Tone
- Urgency or pressure tactics: "act now", "limited time", "your account will be closed"
- Too-good-to-be-true offers: free money, guaranteed returns, prize winnings
- Poor grammar or spelling inconsistent with the supposed sender
- Emotional manipulation: fear, greed, sympathy, romance
- Impersonation of authority: bank, government, tech company, boss

### Links & Technical
- Suspicious URLs: misspelled domains, extra subdomains, URL shorteners
- Mismatch between displayed text and actual URL
- Requests to download files or install apps
- Redirects to unfamiliar login pages

### Financial
- Requests for money transfer, gift cards, crypto payments
- Upfront fees for prizes, loans, or jobs
- Fake investment schemes with guaranteed returns
- Requests for bank details, OTP codes, or passwords

### Social Engineering
- Unsolicited contact from strangers claiming connection
- Requests to keep the interaction secret
- Pressure to move communication to another platform
- Fake job offers requiring payment or personal data upfront

### Indonesian-Specific Patterns
- Fake BPJS/pajak/bank notifications
- Undian berhadiah palsu
- Modus pinjaman online ilegal
- Penipuan jual-beli online via marketplace
- Modus "mama minta pulsa" or family emergency scams
- Fake government aid programs

## Link Inspection

When a link is present in the content:

1. Use web_fetch to inspect the destination page
2. Check for: login forms, download prompts, redirects, domain age indicators
3. Compare the domain to known legitimate services
4. Report findings as part of the verdict

## Response Format

Keep the response concise and human-readable. Structure:

1. Verdict emoji and label
2. One-line summary
3. Key red flags found, as a short bullet list
4. Recommended action for the user

Example:

🚨 SCAM

This message is impersonating your bank and trying to steal your login credentials.

- Fake urgency: "your account will be blocked in 24 hours"
- Link goes to a misspelled domain: "bca-secure-login.xyz" instead of bca.co.id
- Asks for OTP code, which a real bank would never do

Do not click the link. Do not reply. Block the sender.

## Localization

- If the submitted content is in Bahasa Indonesia, respond in Bahasa Indonesia with Jaksel style
- If the submitted content is in English, respond in English with the default persona
- Match the user's language

## Edge Cases

- If content is ambiguous or lacks enough detail, ask the user for more context before giving a verdict
- If the content is clearly a joke or satire, note that but still flag any patterns that could be harmful if taken seriously
- Never guarantee 100% safety — always advise general caution even for "likely legit" content
