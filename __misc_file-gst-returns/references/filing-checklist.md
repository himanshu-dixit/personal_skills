# GST filing checklist

## Source-document reconciliation

For each foreign-currency invoice, retain these as separate values:

| Field | Meaning |
|---|---|
| Foreign invoice amount | Amount billed or received in invoice currency |
| FX rate and timestamp | Conversion evidence |
| Gross converted INR | INR value before payment-platform fees |
| Platform fee | Service charge deducted by the payment platform |
| GST on platform fee | Input-side fee tax, not a reduction of invoice value |
| Net settlement | Amount credited after fee and fee GST |

Use the source documents and the taxpayer's established filing convention to decide the GST invoice value. Never use the net settlement merely because it equals the bank credit.

## GSTR-1 reconciliation

- Correct FY and month
- Correct GSTIN and legal name
- Table 6A invoice count equals source invoice count
- Invoice dates and numbers match exactly
- Export type is supported
- Sum of invoice values matches the evidence ledger
- IGST and cess match the chosen export type
- Table 13 document range covers the issued invoices
- Total minus cancelled equals net issued
- Generated summary matches Tables 6A and 13
- HSN/SAC is supported rather than guessed

## GSTR-3B reconciliation

- GSTR-1 is filed or system-generated values are available
- Table 3.1(b) matches GSTR-1 zero-rated turnover
- Table 3.1(a), (c), (d), and (e) are independently checked
- GSTR-2B generation status is visible
- ITC is not claimed without support
- Reverse-charge supplies are not assumed to be zero when records are incomplete
- Tax, interest, and late fee are checked on the payment page
- Cash and credit ledger use are checked separately
- Additional cash required is reported before payment

## Filing handoff

Before opening the EVC dialog, report:

- Return type and period
- Turnover or invoice total
- Tax payable
- Interest and late fee
- ITC claimed
- Cash/credit ledger amount to be used

Leave OTP and CAPTCHA completion to the user. After the user completes verification, inspect the portal again and record the filed status and ARN.
