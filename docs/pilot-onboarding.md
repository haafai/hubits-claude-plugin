# Onboarding a pilot client to Hubits Finance in Claude

Run this with the client. It takes about 20 minutes once their organisation is ready.

## Before the call

1. **Roles.** In Hubits admin, confirm who in the client's organisation holds **Owner**, **Accounting Admin** or **Accounting Officer**. Only those users see the accounts in Claude. Everyone else sees sales, items, stock and bills, as far as their role allows.
2. **Switch the organisation on for Claude.** Enable the `ClaudeConnector` organisation feature: see "Enable or disable the pilot for one organisation" in `haafai.app.identity/docs/claude-connector-runbook.md`. That runbook's SQL is written for SQL Server; check it against the database identity runs on today before you run it. Read the row back afterwards.
3. **Their Claude plan.** Plugins can be added on every Claude plan. On a Claude **Team or Enterprise** plan, the client's Claude Owner must:
   - add the plugin's Hubits connector for their organisation;
   - allow members to add plugins, or add Hubits Finance for them under Organization settings, Plugins & skills.

## On the call

1. **Remove any old connector.** If the client already added `mcp.hubits.io` as a custom connector in Claude, remove it (Customize, Connectors). Otherwise the same tools can show twice.
2. **Add the plugin.** In Claude, go to Customize, Plugins, then:
   - **Add marketplace** with `haafai/hubits-claude-plugin` (once the repo is public; while it is private, the client grants the Claude GitHub app access, or you use the next option), or
   - **Upload plugin**, with the `hubits-finance.zip` from the latest release.
3. **Install Hubits Finance**, open its Connectors and connect **Hubits**.
4. **Sign in to Hubits** on the page that opens, choose the organisation and decide on **Allow Claude to make changes**:
   - off: Claude can only read;
   - on: Claude can also change items and prices and create drafts (bills, stock adjustments and transfers, invoices, quotes), always after the user's yes.
5. **Smoke questions.** Ask each, in a new Claude conversation:
   - "How did we do last week?"
   - "What's running low on stock?"
   - "Which supplier bills are overdue?"
   - "Show me last month's profit and loss and explain it" (Owner or accountant only)
6. **Tell the client:**
   - drafts stay drafts until someone posts them in Hubits;
   - nothing is ever paid from Claude;
   - how to disconnect: Customize, Connectors in Claude, or Connected apps in Hubits.

## Turning it off

- One organisation: disable its `ClaudeConnector` flag (same runbook). This stops existing sessions on their next call.
- One person: revoke their connection in Hubits (Connected apps), or they disconnect in Claude.
