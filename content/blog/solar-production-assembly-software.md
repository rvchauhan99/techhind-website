---
title: "Solar BOM and kit assembly: a guide for EPC warehouses"
metaTitle: "Solar BOM & Kit Assembly: A Guide for EPC Warehouses"
description: "How to prepare solar kits in your own warehouse: a sample bill of materials for a 3.24 kW system, work orders, shortage checks, kit cost and serial tracking."
slug: solar-production-assembly-software
date: 2026-09-05
updated: 2026-12-24
status: published
author: techHind
keywords:
  - solar BOM
  - solar bill of materials
  - solar kit assembly
  - solar work order
relatedFeatures:
  - solar-production-assembly
  - solar-inventory-software
linkedin: |
  The team reaches the site at 9. At 11 someone drives back for four MC4 connectors.

  A kit packed in the warehouse prevents this. Three things make it work:

  🔧 One standard BOM for each system size, so nobody packs from memory
  🔧 A shortage check the day before, not on the morning of dispatch
  🔧 One person who counts and signs the kit

  You do not need a factory for this. A table, a list and a rule are enough to start.

  The guide has a sample bill of materials for a 3.24 kW rooftop system, a way to work out the kit cost, and the point where a spreadsheet stops being enough.

  https://techhind.in/blog/solar-production-assembly-software

  #SolarEPC #SolarBOM #SolarIndia
---

If your installers regularly go back for a missing connector, you do not have an installer problem. You have a packing problem. Preparing kits in the warehouse, from a fixed bill of materials (BOM), solves most of it. This guide explains how to start, with a sample BOM you can change.

## When kit assembly makes sense

It is useful when you:

- Install the same few system sizes again and again
- Wire your own ACDB and DCDB boxes instead of buying them ready
- Send material to several sites on the same day
- Supply dealers who want a complete set

It is not useful when every job is different, such as large industrial roofs. There, a separate material list for each project is better.

## A sample BOM for a 3.24 kW on-grid system

This example uses 6 panels of 540 W. Quantities depend on the roof, the structure and your DISCOM's rules, so treat them as a starting point and let your engineer approve them.

| Item | Example quantity | Track by serial? |
|---|---|---|
| Solar panel, 540 W | 6 | Yes |
| On-grid inverter, 3 to 3.3 kW | 1 | Yes |
| Mounting structure set for 6 panels | 1 | No |
| DCDB with fuse and surge protection | 1 | Optional |
| ACDB with breaker and surge protection | 1 | Optional |
| DC cable, red and black | As measured in the survey | No |
| AC cable | As measured in the survey | No |
| MC4 connector pairs | 4, including spares | No |
| Earthing electrodes with compound | 3 | No |
| Earthing cable or strip | As measured in the survey | No |
| Lightning arrester | 1 | No |
| Conduit, clamps, ties and lugs | 1 set | No |
| Danger boards and labels | 1 set | No |

Split the list into two parts. The fixed part goes into the kit. The measured part, mainly cables, comes from the [site survey](/blog/solar-site-survey-software-india) and is cut for each order.

![Bill of materials list for standard solar systems](/platform/solar-bill-of-materials.png "Standard BOMs for common system sizes in techHind. Sample data")

## Keep versions of your BOM

A BOM changes when you switch inverter brand or a new rule asks for a different protection device. Do not edit the old list. Make version 2 with a start date and stop using version 1. Otherwise, when a customer calls next year, you cannot say what was inside their kit.

Also record wastage. If you usually lose a little cable in cutting, add that percentage to the BOM. Your purchase plan and your cost will then be closer to reality.

## The work order, in six steps

1. **Plan.** Decide the finished item, the quantity and the date. For example, ten DCDB boxes by Friday.
2. **Check shortages.** Compare the BOM with stock today, not on the morning of assembly.
3. **Pick.** Print the pick list and collect everything on one table.
4. **Assemble and test.** Test every box before it is closed.
5. **Record the result.** Good pieces, rejected pieces and extra material used.
6. **Update stock.** Components go down and finished kits go up, at the same time.

Step 6 is where spreadsheets fail. If someone reduces the components but forgets to add the kits, the stock is wrong in two places.

## Work out the real cost of a kit

Use this simple formula:

**Kit cost = material used + wastage + labour + share of overhead**

An example with made-up numbers for ten DCDB boxes:

| Example cost | Amount |
|---|---|
| Material for 10 boxes | ₹14,000 |
| Wastage | ₹400 |
| Labour, one person for one day | ₹900 |
| Overhead | ₹300 |
| Total | ₹15,600 |
| Cost for each good box, if 1 is rejected | ₹1,733 |

Compare the last number with the price of a ready-made box. Many teams discover that rejection, and not labour, decides whether in-house work is worth it.

## Make every kit traceable

Give each finished box its own serial number and note the serial numbers of the main parts inside. When a surge protector from one batch fails, you can then find every site that has it. Combined with [panel and inverter serial tracking](/blog/solar-inventory-software-epc), you can answer any service call from the desk.

## Common mistakes

- **Packing from memory.** Experienced people forget too, usually on the busiest day.
- **Taking parts from a finished kit.** The next team finds the gap at the site. If you must do it, open the kit in the system as well.
- **Substituting without a note.** Using a different breaker may be fine, but the record must show it.
- **Mixing sales and production lists.** The list in your quotation tells the customer what they get. The production BOM tells the store what to pick. Keep both.

## Doing this in techHind

techHind has a production section inside the same system as your stock. You create a BOM with versions, wastage and labour cost, then raise a work order. Approving it locks the BOM for that order. The pick list shows shortages, and one booking reduces the components and adds the finished kits, including rejected pieces and substitutes. It is made for kits and boxes assembled in your warehouse, not for a panel manufacturing line. See the [production and assembly page](/features/solar-production-assembly) for details.
