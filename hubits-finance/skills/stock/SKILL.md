---
name: stock
description: Use when someone asks what is running low or out, what stock they hold and what it is worth, how an item's stock moved, or wants to record wastage, a count correction or found stock, or move stock between outlets or warehouses in Hubits. Changes are drafts, made only after the user says yes.
---

# Stock

## Looking

- **Running low:** `inventory_list_low_stock` lists items at or below their reorder point.
- **What we hold:** `inventory_get_stock_levels` gives stock on hand per item, across all locations; filter by name, SKU or code. `inventory_get_stock_value` gives the total value on hand (stock × cost price, the same figure as the inventory dashboard), with counts in stock, low and out.
- **One item:** `inventory_search_items` finds it by name, SKU or barcode. `inventory_get_item_detail` gives its variants, pricing and stock-tracking settings. `inventory_get_stock_movements` shows its movement history, newest first, one row per location (quantity in, positive, or out, negative, with the type of movement), optionally for a date range.

When the user names an item loosely, search first. If several match, ask which one. `inventory_get_item_detail` takes a product id; when you only have a variant id from search, use `inventory_get_stock_levels` or `inventory_get_stock_movements` instead.

## When a list is cut short

`inventory_get_stock_levels` and `inventory_list_low_stock` return at most 200 rows and do not say when they stop. If you get exactly 200, say the list may be incomplete and narrow it with a search term. `inventory_get_stock_movements` returns a page with `totalCount`; when `totalCount` is larger than the rows returned, say how many more there are and narrow the dates or the item.

## Drafting a change

Two changes are possible, and both create a **draft** that has no stock effect until a person reviews and posts it in Hubits.

- `inventory_create_adjustment_draft` records wastage, a count correction or found stock. A positive quantity adds stock; a negative quantity removes it.
- `inventory_create_transfer_draft` records a move between two outlets or warehouses.

Before either:

1. Show the item, the location or locations, the quantity and the direction (adds or removes, from and to), and the reason.
2. Then wait for the user's yes.
3. Create the draft. Tell the user it is a draft and must be posted in Hubits (Inventory) before stock changes.

## What is not available yet

Stock counts (stock takes) and receiving goods against a purchase order are not available from Claude yet. Point the user to Hubits for those.

## When the drafting tools are missing

The connection was made without changes allowed. The user can reconnect Hubits in Claude and tick **Allow Claude to make changes** on the Hubits consent screen.
