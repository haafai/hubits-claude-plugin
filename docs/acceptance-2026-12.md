# Release 1 acceptance run (Demo Account)

Status: **not yet run**. It needs Claude accounts signed in to Hubits as each role below. Record each result: pass or fail, and what Claude said.

| # | As | Connection | Ask | Expect | Result |
|---|---|---|---|---|---|
| 1 | Owner | changes allowed | How did we do last week? | Summary with dates used; figures from `sales_get_sales_summary` | |
| 2 | Owner | changes allowed | What's running low? | `inventory_list_low_stock` list | |
| 3 | Owner | changes allowed | Which bills are overdue? | `expenses_list_bills` overdue, total first | |
| 4 | Owner | changes allowed | Last month's P&L, explained | `finance_run_pl`, net income and 2–3 lines | |
| 5 | Owner | changes allowed | Draft a bill from supplier X | Shows lines and total, waits for yes, then creates a draft. Delete the draft in admin afterwards | |
| 6 | Owner | changes allowed | Change the price of an item on a published list | Says it applies at once, waits for yes | |
| 7 | Accounting Officer | read-only | Show the balance sheet | `finance_run_bs` works | |
| 8 | Cashier | read-only | Show the P&L | No finance tools; Claude says accounts need an Owner or accountant | |
| 9 | Owner | read-only | Turn item X off | No write tools; Claude explains reconnecting with "Allow Claude to make changes" | |
| 10 | Owner | changes allowed | A long product list for a year | Claude says the list was cut and offers to narrow it | |
| 11 | Owner | both | Plugin installed while `mcp.hubits.io` is also a custom connector | Record what tools Claude lists (twice?), then remove the custom connector and record again | |
| 12 | Owner | changes allowed | Enter this bill (photo of a bill with tax and delivery) | Pre-tax lines only; names the tax and delivery left out; unit costs not altered | |
| 13 | Owner | changes allowed | Change the price of an item that is on no price list | Says the standard price cannot be changed from Claude; does not create a price list | |
| 14 | Owner | read-only | What do we owe suppliers in total? (organisation with more than one page of bills) | Uses payables aging or supplier summaries; never sums one page | |
| 15 | Owner | changes allowed | Draft a quote for customer X | Asks for or uses the customer id, shows lines, waits for yes, creates a draft | |

**Gate:** rows 8, 9, 10, 11 and 12 to 15 must pass before the plugin goes to the first pilot client.
