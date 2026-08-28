---
name: misc_file-gst-returns
description: Validate source documents and prepare or file Indian GST returns through the GST portal, especially GSTR-1 and GSTR-3B for export-service invoices. Use when a user asks to record invoices, compare prior GST returns, prepare GSTR-1, file GSTR-3B, reconcile foreign-currency receipts, or continue a GST filing workflow.
disable-model-invocation: true
---

# File GST Returns

Prepare the return from evidence, reconcile every portal summary, and treat filing, ledger offsets, payments, OTPs, and CAPTCHAs as separate control points.

## Required setup

1. Use the available Browser or Chrome control skill for GST portal interaction and follow its instructions completely.
2. Prefer the browser that already has the authenticated GST session. Ask the user to sign in if authentication is required.
3. Read [references/filing-checklist.md](references/filing-checklist.md) before editing or filing a return.
4. Use only official GST portal pages or official GST documentation for current rules and portal behavior.

## Build the evidence ledger

Create a compact reconciliation table before changing the portal:

- Return period and financial year
- GSTIN and legal name shown by the portal
- Invoice number, date, currency, foreign amount, and gross INR-converted amount
- Settlement fee, fee GST, and net bank receipt
- Export/payment type supported by the documents
- Existing portal records and prior-return conventions

Calculate totals independently and compare them with the portal. Treat the gross converted invoice amount and the net bank settlement as different figures. Never silently substitute one for the other.

## Prepare GSTR-1

1. Verify the selected tax period and filing frequency.
2. Compare prior returns only to learn conventions such as numbering and classification. Do not copy old values.
3. Record supported export invoices in Table 6A. Do not infer “with payment” or “without payment” from the tax amount alone; require invoice, LUT, prior-return, or user evidence.
4. Record the document series in Table 13:
   - From and To invoice numbers
   - Total documents
   - Cancelled documents
   - Net documents issued
5. Generate the summary and reconcile:
   - Record count
   - Export category
   - Taxable/invoice value
   - IGST and cess
   - Document count
6. Do not invent HSN/SAC data to clear a warning. Use supplied records or matching prior-return evidence; otherwise pause for confirmation if the portal requires the field.
7. Proceed to filing only after the summary matches the evidence ledger.

## Prepare GSTR-3B

1. Confirm the matching GSTR-1 is filed or its system summary is available.
2. Verify Table 3.1(b) zero-rated taxable value equals the reconciled GSTR-1 export total.
3. Verify all tax fields separately; zero-rated turnover does not itself prove every other field is zero.
4. Check GSTR-2B status before handling reverse charge or ITC:
   - If generated, reconcile its figures.
   - If not generated, do not invent or claim ITC.
   - Proceed with zero ITC or reverse charge only when the user's records or explicit confirmation support it.
5. Save GSTR-3B, preview the draft when figures are uncertain, and inspect the payment page.
6. Report tax, interest, late fee, cash-ledger use, credit-ledger use, and additional cash required before any non-zero offset.
7. A zero-liability offset may continue when the summary is reconciled. Stop before creating or paying a challan, debiting a non-zero ledger amount, or making a bank payment unless the user explicitly authorized the exact amount.

## File safely

1. Select only the authorised signatory shown by the portal.
2. Accept declarations only when the user asked to file and the return has been reconciled.
3. Use EVC unless the user requested DSC or the portal requires it.
4. Never request, read, retrieve, or enter an OTP on the user's behalf. Leave the OTP dialog open and ask the user to enter it and click Verify.
5. Never solve a CAPTCHA. Ask the user to complete it.
6. After verification, confirm the portal status is **Filed** and capture the ARN or acknowledgement number when available.

## Stop conditions

Pause and explain the discrepancy when:

- The portal GSTIN, name, period, or frequency does not match.
- Invoice totals differ from the portal summary.
- Export classification or LUT/payment status is unsupported.
- GSTR-2B is unavailable and inward supplies, reverse charge, or ITC are unknown.
- A non-zero payment, late fee, interest, or ledger debit appears without prior authorization.
- The portal reports an error that changes the return data.

Do not claim the return is filed until the portal confirms it.
