# Submitting Hubits Finance to the Claude directory

Submit at https://claude.ai/directory/manage, from a paid Claude account (on Team or Enterprise, the Owner submits). Submit **two** listings: the connector first, then the plugin. Both use the same URL, so users with both see one set of tools.

## Before submitting

- [ ] Gateway PR "Tools carry their title in annotations too" (hubits-mcp-gateway #10) merged and deployed.
- [ ] This repo's `main` has the plugin (PR #1 merged), and the repo is **public**. It must be public before the listing goes live; validation can run while it is private if the Claude GitHub app is installed.
- [ ] Privacy policy addition (hubits.io #18) merged and live at https://hubits.io/terms#privacy.
- [ ] Icon: a square PNG of the Hubits logo.
- [ ] A reviewer login: a Hubits user in **Demo Account** (`ClaudeConnector` is on), with the **Owner** role so every tool can be tried. Give the email and password only in the form's test-account field.
- [ ] `claude plugin validate .` passes (it does at v0.2.0).

## 1. Connector listing (Submit new → MCP connector)

| Field | Value |
|---|---|
| Server URL | `https://mcp.hubits.io/mcp` |
| Auth | OAuth 2.0. Dynamic client registration at `https://mcp.hubits.io/register`, PKCE S256, redirects `https://claude.ai/api/mcp/auth_callback` and `https://claude.com/api/mcp/auth_callback`, plus loopback for Claude Code |
| Name, one-liner, description, categories | From `LISTING.md` |
| Documentation | https://github.com/haafai/hubits-claude-plugin/blob/main/hubits-finance/README.md |
| Privacy policy | https://hubits.io/terms#privacy |
| Support | support@hubits.io |
| Data the server reads | The signed-in user's Hubits data in the one organisation they chose, limited by their role: sales, catalogue and prices, stock, purchasing and bills, and accounting reports (Owner and accounting roles only) |
| Writes | Only with "Allow Claude to make changes": items on or off, prices on price lists, catalogue structure, and drafts (sales invoices and quotes, supplier bills, stock adjustments and transfers). No tool moves money, pays, posts or approves |

Sign-in checks done 2026-12-13 against production:
- An unsigned `POST /mcp` returns 401 with `WWW-Authenticate: Bearer resource_metadata="https://mcp.hubits.io/.well-known/oauth-protected-resource/mcp"`.
- The protected resource's `resource` is exactly `https://mcp.hubits.io/mcp`.
- Authorization server metadata: S256, `authorization_code` and `refresh_token`, token auth `none` or `client_secret_post`.

## 2. Plugin listing (Submit new → Plugin bundle)

| Field | Value |
|---|---|
| Repository | `haafai/hubits-claude-plugin`, folder `hubits-finance`, branch `main` |
| Name, one-liner, description, categories | From `LISTING.md` |
| Bundled connector | The connector above, same URL |

## Compliance answers (both listings)

- **Financial transactions:** no tool transfers money, pays bills, records payments or posts journals. Accounting is read-only; writes are drafts or catalogue changes, each after the user's yes.
- **Tools:** every tool has a title and a `readOnlyHint` or `destructiveHint` annotation. Reads and writes are separate tools. There is no generic request tool.
- **First-party:** the server calls only Hubits' own APIs.
- **Data:** see "Connected AI apps" in the privacy policy.

## After submitting

The listing is scanned, then reviewed by a person. Raising `version` in `hubits-finance/.claude-plugin/plugin.json` and merging to `main` publishes updates after each scan.
