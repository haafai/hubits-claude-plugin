---
name: purchasing-and-bills
description: Use when someone asks what the business owes suppliers, which bills are overdue or due soon, a supplier's balance, the status of a purchase order, or wants to enter a supplier bill in Hubits. Bills are created as drafts for review, only after the user says yes; nothing is paid from Claude.
---

# Purchasing and bills

## Looking

- **What we owe:** `expenses_list_bills` with filter `outstanding` (approved, with an unpaid balance) or `overdue` (outstanding and past due, earliest first). `expenses_get_bill` shows one bill in full.
- **Suppliers:** `expenses_list_suppliers` finds them. `expenses_get_supplier_summary` gives one supplier's total billed, paid, outstanding and credits.
- **Purchase orders:** `expenses_list_purchase_orders` and `expenses_get_purchase_order`.

For "how much do we owe in total", use `finance_run_aging` (payables) when the user can see the accounts, or `expenses_get_supplier_summary` per supplier. Do not add up a page of bills and call it the total. Lead with the few bills that matter most (the largest, or the most overdue), then offer the full list.

## When a list is cut short

Bill and purchase-order lists come one page at a time. The footer says so: "N of M bills.", "N of M purchase orders." or "First N overdue bills by due date; there may be more." Repeat that to the user, and never present the rows shown as everything owed.

## Entering a bill

`expenses_create_bill_draft` creates a supplier bill for review in Hubits (Bills). It is not approved, posted or paid by this action. The draft holds **pre-tax lines only**: no tax, discount or freight, and its total must equal the sum of quantity × unit cost.

1. Find the supplier with `expenses_list_suppliers`. If more than one matches, ask which.
2. Show the supplier, the date, each line (description, quantity, unit cost) and the total. The total must equal the sum of the lines.
3. Then wait for the user's yes.
4. Create the draft, and say that someone needs to review and approve it in Hubits.

When the user sends a photo or PDF of a bill, read the lines from it, show them back as in step 2, and ask the user to check them before going on.

If the paper bill has tax, a discount or freight, enter the lines before tax. Tell the user what was left out (for example "GST 1,240 and delivery 300") and that it must be added in Hubits before the bill is approved. Never change a unit cost to make the total match the paper.

## Never from Claude

Paying a bill, approving a bill and recording a payment cannot be done here. Say so, and point to Hubits.

## When the drafting tool is missing

The connection was made without changes allowed. The user can reconnect Hubits in Claude and tick **Allow Claude to make changes** on the Hubits consent screen.
