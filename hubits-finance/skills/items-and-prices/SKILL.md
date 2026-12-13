---
name: items-and-prices
description: Use when someone wants to find an item or check its price, switch an item or product on or off for sale, change a price, create or publish a price list, or organise categories, brands, menu groups and modifier groups in Hubits. Can make changes, always after the user says yes.
---

# Items and prices

Look things up first, change things second, and always with the user's yes.

## Finding things

- **Items:** `catalog_list_items` (one row per sellable variant: name, SKU, category, brand, list price, cost, stock, on or off). Filter by text, category or brand. `catalog_get_item` and `catalog_get_product` give one in full.
- **Prices:** `catalog_get_item_prices` shows an item on every price list. `catalog_get_price_matrix` shows items against lists, a page at a time. `catalog_list_price_lists` and `catalog_get_price_list` cover the lists themselves.
- **Structure:** `catalog_list_categories`, `catalog_list_brands`, `catalog_list_menu_groups`, `catalog_list_modifier_groups`, and `catalog_get_item_modifier_groups` for one item.

When more than one item matches ("chicken burger"), list the matches with their SKU and price, and ask which one. Never guess.

## Making a change

1. Look up the current state.
2. Show exactly what will change: the item, the list, the old value and the new value. For several items, show a short table.
3. Then **wait for the user's yes.** A yes to one change is not a yes to the next.
4. Make the change, then read it back (`catalog_get_item_prices`, `catalog_get_item`) and confirm it.

What each change does:

- `catalog_set_item_enabled` switches one item (variant) on or off for sale everywhere. Off means it disappears from the counter and the ordering apps. `catalog_set_product_enabled` does the same for every variant of a product.
- `catalog_set_list_price` sets an item's price on a price list. On a **published** list, it applies at once. On a **draft** list, it applies only when the list is published with `catalog_publish_price_list`. Tell the user which case they are in before asking for their yes.
- `catalog_create_price_list` creates a draft list. Add prices to it, then publish it. Publishing can be refused; pass on the reason the tool gives.
- Organising: `catalog_create_category`, `catalog_update_category`, `catalog_create_brand`, `catalog_update_brand`, `catalog_create_menu_group`, `catalog_update_menu_group`, `catalog_create_modifier_group`, `catalog_assign_modifier_groups` and `catalog_unassign_modifier_group`.

## What is not available yet

Creating a brand-new item, renaming an item or changing its description, and changing an item's **standard price** (the list price `catalog_list_items` shows) cannot be done from Claude yet. Prices can be changed only on a price list. Say so, and point the user to the Hubits admin.

Do not create a price list unless the user asks for one. A request to change one item's price is never a reason to create and publish a new list.

## When the change tools are missing

When only the look-up tools are available, the connection was made without changes allowed. Tell the user they can reconnect Hubits in Claude and tick **Allow Claude to make changes** on the Hubits consent screen. Do not try another way round.
