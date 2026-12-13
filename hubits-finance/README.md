# Hubits Finance for Claude

Hubits Finance connects Claude to your business on [Hubits](https://hubits.io), so you can ask about it in plain words and get answers from your own figures: sales, items and prices, stock, purchasing and bills, and your accounts.

## What it can do

- **Sales**: how the business did, best and worst sellers, busy hours, outlets compared, till cash-ups, voids, discounts, refunds and who owes you money. Draft a sales invoice or quote.
- **Items and prices**: find items, switch them on or off, change prices on a price list, and manage price lists, categories, brands, menu groups and modifiers.
- **Stock**: what is running low, what you hold and what it is worth, and draft stock adjustments and transfers.
- **Purchasing and bills**: what you owe, overdue bills, supplier balances and purchase orders, and draft bills.
- **Accounts**: profit and loss, balance sheet, cash flow, trial balance and aging, explained in plain words.

Claude never posts or pays anything on its own. Every change needs your yes first, and drafts stay drafts until someone posts them in Hubits.

## Who can see what

Claude acts as you, inside the one Hubits organisation you choose when you connect, and sees only what your Hubits role allows.

- **Accounts** (profit and loss, balance sheet, ledger and the rest) are shown only to users with the **Owner**, **Accounting Admin** or **Accounting Officer** role.
- **Changes** (prices, items on or off, drafts) are possible only if you tick **Allow Claude to make changes** when you connect. Leave it off for a read-only connection.

## Getting your organisation switched on

Hubits Finance for Claude is available to Hubits organisations that the Hubits team has switched on. If you sign in and see "The Claude connector isn't enabled for your organisation", contact support@hubits.io or your Hubits account manager to have it switched on.

## Getting connected

1. Add this plugin in Claude (Customize, Plugins).
2. Open the plugin's Connectors and connect **Hubits**.
3. Sign in to Hubits, choose your organisation, and decide whether to tick **Allow Claude to make changes**.

In Claude Code, install it with:

```
/plugin marketplace add haafai/hubits-claude-plugin
/plugin install hubits-finance@hubits
```

If you already added `mcp.hubits.io` as a custom connector, remove it first so the tools are not listed twice.

To disconnect, remove the connector in Claude (Customize, Connectors), or revoke the connection in Hubits (Connected apps).

## Privacy

Claude reads your Hubits data only while you have it connected, and only to answer what you ask. Your data stays in Hubits; Claude receives the results of the tools it calls. See the [Hubits privacy policy](https://hubits.io/terms#privacy).

## Help

Email support@hubits.io, or contact your Hubits account manager.
