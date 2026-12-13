---
name: purchasing-and-bills
description: Use when someone asks what the business owes suppliers, which bills are overdue or due soon, a supplier's balance, the status of a purchase order, or wants to enter a supplier bill in Hubits. Bills are created as drafts for review, only after the user says yes; nothing is paid from Claude.
---

# Purchasing and bills

## Looking

- **What we owe:** `expenses_list_bills` with filter `outstanding` (approved, with an unpaid balance) or `overdue` (outstanding and past due, earliest first). `expenses_get_bill` shows one bill in full.
- **Suppliers:** `expenses_list_suppliers` finds them. `expenses_get_supplier_summary` gives one supplier's total billed, paid, outstanding and credits.
- **Purchase orders:** `expenses_list_purchase_orders` and `expenses_get_purchase_order`.

Lead with the total and the few that matter most (the largest, or the most overdue), then offer the full list.

## Entering a bill

`expenses_create_bill_draft` creates a supplier bill for review in Hubits (Bills). It is not approved, posted or paid by this action.

1. Find the supplier with `expenses_list_suppliers`. If more than one matches, ask which.
2. Show the supplier, the date, each line (description, quantity, unit cost) and the total. The total must equal the sum of the lines.
3. Then wait for the user's yes.
4. Create the draft, and say that someone needs to review and approve it in Hubits.

When the user sends a photo or PDF of a bill, read the lines from it, show them back as in step 2, and ask the user to check them before going on.

## Never from Claude

Paying a bill, approving a bill and recording a payment cannot be done here. Say so, and point to Hubits.

## When the drafting tool is missing

The connection was made without changes allowed. The user can reconnect Hubits in Claude and tick **Allow Claude to make changes** on the Hubits consent screen.
