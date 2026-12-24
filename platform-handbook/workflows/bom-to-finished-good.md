# Workflow: Parts to Finished Kit

## Overview

How parts in your warehouse become a finished kit, from the bill of materials to a closed work order.

## Process Flow

```
Bill of Materials → Work Order → Approval → Pick List
    → Kit Booking → Stock Update → Work Order Closed
```

## Before You Start

1. The kit and its parts exist in the product list
2. The production warehouse is set up
3. The parts are in stock, by purchase or transfer
4. A warehouse for rejected kits exists, if you expect rejects

## Stage Summary

| Stage | Result |
|-------|--------|
| Bill of materials | An active list of parts with standard cost |
| Work order | A planned quantity with warehouse and dates |
| Approval | The BOM version is fixed for this work order |
| Pick list | Parts are collected and shortages are visible |
| Kit booking | Parts leave stock and finished kits enter stock |
| Close | Complete, or closed early with the history kept |

## Good to Know

- The production BOM is the recipe for a kit. The material list in a quotation or order is separate.
- Fabrication and installation at the site come after the sale and are not part of this workflow.
