---
name: financial-statements
description: Use when anyone asks about profit, the P&L, the balance sheet, cash flow, cash in the bank, what the business owes or is owed, the trial balance, why an account moved, or whether the month is ready to close in Hubits. Only Owners and accountants can see the accounts; reads them and explains them in plain words, changing nothing.
---

# Financial statements

Read the organisation's accounts and explain them so an owner who is not an accountant can act on them. Every figure comes from Hubits; never estimate one.

## Pick the statement

- **How are we doing?** `finance_get_financial_overview` (cash position, receivables and payables aging, headline KPIs) or `finance_get_dashboard` (aging, cash in and out, sales and purchases series, expense categories, year-to-date tax, top customers and suppliers).
- **Profit:** `finance_run_pl` for a date range (income, cost of goods sold, expenses, gross profit, net income).
- **Position:** `finance_run_bs` as at a date (assets, liabilities, equity).
- **Cash:** `finance_run_cash_flow` for a date range (operating, investing, financing). `finance_get_cash_position` and `finance_get_bank_accounts` give balances now. `finance_get_bank_transactions` lists statement lines.
- **Owed and owing:** `finance_run_aging` as at a date, receivables or payables, in buckets: current, 1–30, 31–60, 61–90 and 90+ days.
- **Checks:** `finance_run_tb` as at a date (it should balance; say so if it does not). `finance_get_period_close_checklist` says whether a period is locked and which close blockers are still open.
- **Why did an account move?** Find it with `finance_list_accounts`, read `finance_get_account_balance`, then `finance_query_ledger` for that account and period: the posted lines with a running balance. Open one entry with `finance_get_journal_entry`.
- **Bank reconciliation status:** `finance_list_bank_reconciliations`. `finance_list_match_suggestions` shows suggested matches; accepting them is not part of this skill.

The statements, the trial balance, the aging and the ledger are built from **posted** entries only; drafts and entries awaiting approval do not count. Bank lines, bank balances and reconciliations come from the bank side, not from journals.

## Explaining it

- Lead with the answer and its number ("You made a net profit of 42,300 in November, down from 51,900 in October").
- Then give the two or three lines that explain it, by size of effect, such as "food costs rose 8,100" or "rent was booked twice". `references/reading-statements.md` covers how to read each statement in plain words.
- Use the currency the report returns, and say which dates you used: a period for the P&L and cash flow, an "as at" date for the balance sheet, trial balance and aging.
- When a number looks wrong, show the ledger lines behind it rather than guessing at a cause.

## When a list is cut short

The accounts list and the ledger come in pages. When a response is paged or `truncated`, say so, and fetch the next page only if the question needs it. `finance_get_bank_transactions` returns at most 50 lines and does not say when it stops: if you get 50, say there may be more and narrow the dates or ask for unmatched lines only. Never present a partial sum as a total; use the statement's own totals.

## Who can see the accounts

Only an **Owner or accountant** (Owner, Accounting Admin or Accounting Officer) of the organisation sees these tools. When they are missing, say that the accounts are only available to an Owner or accountant login for this organisation. Do not suggest a workaround or invent figures.

## Not in this version

Posting journals, coding bank lines and accepting bank matches are coming in a later version, with approval first. If asked, say so and point to Hubits.
