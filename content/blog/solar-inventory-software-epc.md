---
title: "Solar panel and inverter serial number tracking: a guide for EPC companies"
metaTitle: "Solar Panel & Inverter Serial Number Tracking Guide"
description: "How to track solar panel and inverter serial numbers from goods receipt to warranty claim: five recording points, a stock check routine and how to handle swaps."
slug: solar-inventory-software-epc
date: 2026-08-17
updated: 2026-12-24
status: published
author: techHind
keywords:
  - solar panel serial number tracking
  - inverter serial number tracking
  - solar inventory management
  - solar warranty claim
relatedFeatures:
  - solar-inventory-software
  - solar-service-warranty
linkedin: |
  A customer calls in the third year. One panel has a fault. The manufacturer asks for the serial number and proof of supply.

  Can your team find both in five minutes?

  Serial tracking only works if you record the number at five points:

  1. When material arrives
  2. When it moves between warehouses
  3. When it leaves for the site
  4. When it is installed
  5. When it is replaced

  Miss one point and the chain is broken.

  The guide covers what to record at each point, how to check stock without closing the warehouse, and what to do when an installer swaps a panel on site.

  https://techhind.in/blog/solar-inventory-software-epc

  #SolarEPC #SolarInventory #SolarIndia
---

Panels and inverters are the most expensive things in your warehouse, and each one carries its own identity. If you know where every serial number is, warranty claims are simple and missing stock is found in a day. If you do not, both become arguments.

## Why the serial number matters

- **Warranty.** The manufacturer asks for the serial number and proof of supply. Without them, you may pay for the replacement yourself.
- **Theft and mix-ups.** A count tells you that two panels are missing. A serial number tells you which two, and who handled them last.
- **Project papers.** Installation reports usually ask for the serial numbers of panels and inverters.
- **Recalls and bad batches.** If one batch has a fault, you can list every customer who received it.

## Record it at five points

| Point | Who | What to record |
|---|---|---|
| 1. Goods receipt | Store | Serial number, model, supplier invoice, date, warehouse |
| 2. Transfer | Both stores | Serial numbers sent and received, with any difference |
| 3. Dispatch | Store | Serial numbers on the delivery challan, order number, vehicle |
| 4. Installation | Installer | Serial numbers fixed on this roof, with photos |
| 5. Replacement | Service | Old serial, new serial, reason, claim number |

The fourth point is the one most teams skip. Material sent to a site is not always the material installed there. Match point 3 and point 4 on the day of installation, while the team is still near the site.

## How to receive a truck properly

1. Match the vehicle's papers with your purchase order before unloading.
2. Count the boxes, and check each one for wet or broken corners.
3. Scan the barcodes. Typing fifty long serial numbers by hand will create mistakes.
4. Compare the scanned list with the supplier's packing list.
5. Write any shortage or damage on the delivery receipt before the driver leaves, and take photos.
6. Keep damaged pieces in a separate place, marked as not for dispatch.

Only then add the stock. If you add it first and check it later, somebody will dispatch a cracked panel.

![Serial number report with status and warehouse](/platform/solar-serial-inventory-report.png "Each serial number has a status, a warehouse and the challan it left with. Sample data")

## Use four clear statuses

Every serial number should be in exactly one of these:

- **Available:** in the warehouse, free to use
- **Reserved:** kept for a confirmed order
- **Issued:** sent to a customer order or a dealer
- **Blocked:** damaged, under claim or waiting for a decision

"Reserved" is the status that prevents fights. Without it, the salesperson sees 40 panels and promises them, while operations has already planned them for two other houses.

## Check stock without closing the warehouse

A full yearly count is painful, so teams avoid it. Do a small one often instead:

- **Every week:** pick one panel model and one inverter model. Count them and scan ten random pieces.
- **Every month:** count all inverters. They are few, small and costly.
- **Every quarter:** count all panels, one warehouse at a time.

When the count is wrong, find the reason before you correct the number. The usual ones are a dispatch without a challan, a return that nobody entered, or a transfer that was sent but never received.

## When the site uses a different panel

It happens. A panel breaks on the roof and the installer takes one meant for another house. Do not punish the swap. Punish the silence. Give the installer a simple rule: send a photo of both serial numbers before leaving the site. The store then updates both orders the same day.

Handle returns in the same way. Extra panels that come back must be scanned in again and not simply added back to the count.

## A warranty claim, step by step

1. The customer reports a fault. Open their order and get the serial number and installation date.
2. Check whether the product warranty or the performance warranty applies.
3. Collect photos, readings and the supply invoice.
4. Send the claim and note the claim number against the serial number.
5. When the replacement arrives, record the new serial number on the customer's order.
6. Keep the old one as blocked until the manufacturer takes it back or closes the claim.

If the information is ready, steps 1 to 3 take minutes. For most companies without tracking, they take days.

## Is a spreadsheet enough?

For one warehouse and a few jobs a month, yes. Use one row for each serial number, and never one row for each delivery. A spreadsheet stops working when two people update it at once, when you have a second warehouse, or when dealers also take stock from you.

## Doing this in techHind

In techHind you enter or scan serial numbers when goods arrive against a purchase order. Confirmed orders reserve stock. The delivery challan issues the serial numbers, and the installer records them at the site. Every serial number has its own history, and a [service ticket or warranty claim](/features/solar-service-warranty) can open the original order directly. If you build your own kits, the next step is our guide to [solar BOM and kit assembly](/blog/solar-production-assembly-software).
