---
name: sales-overview
description: Use when someone asks how their business or an outlet did (today, yesterday, last week, this month), what sold best or worst, busy hours, dine-in versus takeaway or delivery, whether the tills balanced, voids, discounts, refunds, offers, covers or which customers owe money, or wants to draft a sales invoice or quote. Reads Hubits sales reports; drafts only after the user says yes.
---

# Sales overview

Answer questions about sales from the organisation's own Hubits figures. Everything here reads, except drafting an invoice or quote (below).

## Pick the report

Start broad, then drill down only if the question needs it.

1. **How did we do?** `sales_get_sales_summary` for the period. Add `sales_get_revenue_by_month` for a trend, or `sales_get_outlet_performance` to compare outlets.
2. **What sold?** `sales_get_sales_by_product`. Use `sales_get_revenue_by_category` for the shape of the menu, and `sales_get_sales_by_modifier` for add-ons.
3. **When and how?** `sales_get_sales_by_daypart` for busy hours, `sales_get_sales_by_service_type` for dine-in, takeaway and delivery, and `sales_get_covers_report` for guests.
4. **Did the tills balance?** `sales_get_daily_cash_up`. Use its business-day option when the outlet trades past midnight.
5. **Leakage:** `sales_get_voids_and_comps`, `sales_get_discount_exceptions`, `sales_get_refund_history` and `sales_get_offer_performance`.
6. **Who owes us?** `sales_get_receivable_summary`, `sales_get_aging_summary` and `sales_get_customer_balances`.

`references/reports.md` lists every sales report with the question it answers.

## Dates

- The tools default to today, or to a short window ending today. Pass `fromDate` and `toDate` (YYYY-MM-DD) whenever the user names a period.
- "Last week" means the 7 days ending yesterday. "This month" runs from the 1st to today. Say which dates you used.
- Dates come back stamped in the organisation's time zone. Show them as they are; do not convert them.

## Presenting figures

- Lead with the answer and its number ("Net sales last week were 184,520, up 6% on the week before"). Then give two or three lines that explain it.
- Use the currency the report returns. Do not convert currencies or assume one.
- Leave out internal ids unless the user asks for them.
- Compare like with like: the same weekdays, the same outlets, and the same date type.

## When a list is cut short

Row lists stop at a `limit` (often 50). When a response says it was `truncated`, or returns exactly the limit, say so. Offer to narrow the period, the outlet or the category. Never present the total of a truncated list as the whole. When a report returns a summary, use that for totals.

## Drafting an invoice or quote

`sales_create_invoice_draft` creates a draft sales invoice: not posted and not sent; someone approves it in Hubits. `sales_create_quote_draft` creates a draft quotation: not sent; someone reviews and sends it in Hubits.

1. Both need the customer's Hubits id. Looking up customers is not available here yet. If a report you already ran shows the customer's id, use it. Otherwise, ask the user to create the draft in Hubits.
2. Find each item's variant id with `catalog_list_items`.
3. Show the customer, the dates and each line (item, quantity, price) with the total.
4. Then wait for the user's yes.
5. Create the draft, and say it is a draft that someone must approve or send in Hubits.

When these two tools are missing, the connection was made without changes allowed. The user can reconnect and tick **Allow Claude to make changes**.

## When something is missing

- A tool not available usually means the user's connection or role does not include it. Say what you could not see, and suggest asking the organisation's Owner.
- No sales in a period is an answer. Say so plainly, and check the dates and the outlet before concluding the business was closed.
