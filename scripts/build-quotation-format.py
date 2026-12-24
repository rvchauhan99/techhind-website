#!/usr/bin/env python3
"""Builds public/downloads/solar-quotation-format-gst.xlsx, the free solar quotation format.

    pip install xlsxwriter
    python3 scripts/build-quotation-format.py

The formulas follow app/lib/solarGst.ts. Change both when a rate or the subsidy changes.
Every formula is saved with its result, so phone previews that cannot calculate also show amounts.
"""
from pathlib import Path

import xlsxwriter

TARGET = Path(__file__).resolve().parent.parent / "public/downloads/solar-quotation-format-gst.xlsx"
RUPEES = '[>=10000000]"₹"##\\,##\\,##\\,##0.00;[>=100000]"₹"##\\,##\\,##0.00;"₹"##,##0.00'

book = xlsxwriter.Workbook(TARGET)
book.set_properties({"title": "Solar quotation format with GST", "author": "techHind", "company": "techHind"})


def style(**options):
    return book.add_format({"font_name": "Arial", "font_size": 10, "valign": "vcenter", **options})


BOX = {"border": 1, "border_color": "#CBD5E1"}
FILL = {**BOX, "bg_color": "#FFFFCC", "font_color": "#0000FF"}
company = style(bold=True, font_size=16, font_color="#0000FF", bg_color="#FFFFCC")
company_line = style(font_color="#0000FF", bg_color="#FFFFCC")
title = style(bold=True, font_size=14, font_color="#FFFFFF", bg_color="#00823B", align="center")
section = style(bold=True, font_color="#1B365D", bottom=2, bottom_color="#00823B")
head = style(bold=True, bg_color="#F1F5F9", text_wrap=True, **BOX)
label = style(bold=True, **BOX)
cell = style(text_wrap=True, **BOX)
money = style(num_format=RUPEES, align="right", **BOX)
total_label = style(bold=True, font_size=12, bg_color="#E6F3EB", **BOX)
total_money = style(bold=True, font_size=12, bg_color="#E6F3EB", num_format=RUPEES, align="right", **BOX)
fill = style(text_wrap=True, **FILL)
fill_center = style(align="center", **FILL)
fill_date = style(num_format="dd-mm-yyyy", align="left", **FILL)
fill_money = style(num_format=RUPEES, align="right", **FILL)
fill_percent = style(num_format="0.0#%", align="right", **FILL)
fill_number = style(num_format="0.0#", align="left", **FILL)
note = style(font_size=9, font_color="#475569", text_wrap=True, valign="top")
warning = style(font_size=9, bold=True, font_color="#B91C1C", text_wrap=True)

sheet = book.add_worksheet("Quotation")
sheet.hide_gridlines(2)
sheet.set_paper(9)
sheet.fit_to_pages(1, 1)
sheet.set_margins(0.4, 0.4, 0.4, 0.4)
sheet.set_column("A:A", 21)
sheet.set_column("B:B", 31)
sheet.set_column("C:C", 17)
sheet.set_column("D:D", 22)
sheet.set_column("E:E", 3)
sheet.set_column("F:F", 28)
sheet.set_column("G:G", 18)

# Settings, to the right of the printed page
sheet.write("F1", "Settings (not printed)", section)
sheet.write("G1", "", section)
sheet.write("F2", "Price of the full system (₹)", label)
sheet.write("G2", 180000, fill_money)
sheet.write("F3", "This price is", label)
sheet.write("G3", "Before GST", fill_center)
sheet.data_validation("G3", {"validate": "list", "source": ["Before GST", "With GST"]})
sheet.write("F4", "The site is in", label)
sheet.write("G4", "My state", fill_center)
sheet.data_validation("G4", {"validate": "list", "source": ["My state", "Another state"]})
sheet.write("F5", "Home with PM Surya Ghar subsidy", label)
sheet.write("G5", "Yes", fill_center)
sheet.data_validation("G5", {"validate": "list", "source": ["Yes", "No"]})
percent = {"validate": "decimal", "criteria": "between", "minimum": 0, "maximum": 1,
           "error_title": "Check the percentage", "error_message": "Type a value from 0% to 100%."}
for row, text, value in ((6, "Goods share of the price", 0.7), (7, "GST on goods", 0.05), (8, "GST on services", 0.18)):
    sheet.write(f"F{row}", text, label)
    sheet.write(f"G{row}", value, fill_percent)
    sheet.data_validation(f"G{row}", percent)
sheet.merge_range("F9:G12", "The yellow cells are yours to fill. The other amounts are calculated. "
                  "The 70% and 30% split and the rates are explained on the sheet \"How to use\".", note)

# Header
sheet.set_row(0, 26)
sheet.merge_range("A1:D1", "Your Company Name", company)
sheet.merge_range("A2:D2", "Office address, city, state  |  Phone  |  GSTIN", company_line)
sheet.set_row(2, 24)
sheet.merge_range("A3:D3", "SOLAR QUOTATION", title)
details = [
    ("Quotation no.", "Q-001", fill, "Date", "=TODAY()", fill_date),
    ("Customer", "Sample Customer", fill, "Valid till", "=D4+15", fill_date),
    ("Site address", "House no., area, city, PIN code", fill, "Mobile", "50000 00000", fill),
    ("DISCOM", "Name of the electricity company", fill, "Consumer no.", "As on the bill", fill),
    ("System size (kW)", 3, fill_number, "System type", "On-grid rooftop", fill),
]
for index, (left, value, left_style, right, other, right_style) in enumerate(details, start=4):
    sheet.write(f"A{index}", left, label)
    sheet.write(f"B{index}", value, left_style)
    sheet.write(f"C{index}", right, label)
    if str(other).startswith("="):
        # 46380 is 24-12-2026. Excel puts in today's date when the file is opened.
        sheet.write_formula(f"D{index}", other, right_style, 46380 if index == 4 else 46395)
    else:
        sheet.write(f"D{index}", other, right_style)
sheet.data_validation("B8", {"validate": "decimal", "criteria": ">=", "value": 0,
                             "error_title": "Check the size", "error_message": "Type the size in kW as a number."})

# Equipment
sheet.merge_range("A10:D10", "1. What we supply and install", section)
for column, text in zip("ABCD", ("Item", "Make, model and specification", "Quantity", "Warranty")):
    sheet.write(f"{column}11", text, head)
equipment = [
    ("Solar panels", "Make, model, 500 W, DCR", "6 panels = 3 kW", "Product and performance years"),
    ("Inverter", "Make, model, 3 kW", "1", "Years, as per manufacturer"),
    ("Structure", "Hot-dip galvanised, height", "1 set", "Years"),
    ("ACDB and DCDB", "Make, rating", "1 set", "Years"),
    ("Cables", "AC and DC, make, size", "Up to 30 m each", "Years"),
    ("Earthing and arrester", "Type, make", "1 set", "Years"),
    ("Our work", "Installation, testing, net meter file", "Included", "Service period"),
]
for row, values in enumerate(equipment, start=12):
    for column, value in zip("ABCD", values):
        sheet.write(f"{column}{row}", value, fill)

# Price
price, kw, share, goods_rate, service_rate = 180000, 3, 0.7, 0.05, 0.18
goods, service = round(price * share, 2), round(price * (1 - share), 2)
half = round(goods * goods_rate / 2, 2) + round(service * service_rate / 2, 2)
total, subsidy = price + 2 * half, 78000
sheet.merge_range("A20:D20", "2. Price, GST and subsidy", section)
lines = [
    (21, '="Goods: "&ROUND(G6*100,2)&"% of the price before GST"', "Goods: 70% of the price before GST", "=ROUND(D23*G6,2)", goods),
    (22, '="Services: "&ROUND(100-G6*100,2)&"% of the price before GST"', "Services: 30% of the price before GST", "=ROUND(D23-D21,2)", service),
    (23, None, "Price before GST", '=IF(G3="With GST",ROUND(G2/(1+G6*G7+(1-G6)*G8),2),G2)', price),
    (24, None, "CGST", '=IF(G4="Another state",0,ROUND(D21*G7/2,2)+ROUND(D22*G8/2,2))', half),
    (25, None, "SGST", "=D24", half),
    (26, None, "IGST (only for a site in another state)", '=IF(G4="Another state",ROUND(D21*G7,2)+ROUND(D22*G8,2),0)', 0),
    (27, None, "Round off", "=ROUND(D28-D23-D24-D25-D26,2)", 0),
    (28, None, "Total payable to us, with GST", '=IF(G3="With GST",G2,ROUND(D23+D24+D25+D26,2))', total),
    (29, None, "PM Surya Ghar subsidy, paid by the government to your bank account",
     '=IF(G5="Yes",MIN(D28,MIN(B8,2)*30000+MAX(0,MIN(B8,3)-2)*18000),0)', subsidy),
    (30, None, "Your cost after subsidy", "=D28-D29", total - subsidy),
]
for row, formula, text, amount, value in lines:
    main = row in (28, 30)
    sheet.merge_range(f"A{row}:C{row}", "", total_label if main else cell)
    if formula:
        sheet.write_formula(f"A{row}", formula, cell, text)
    else:
        sheet.write(f"A{row}", text, total_label if main else cell)
    sheet.write_formula(f"D{row}", amount, total_money if main else money, value)
sheet.merge_range("A31:D31", "The subsidy is approved and paid by the government. The payment to us does not depend on it.", note)

# Payment terms
sheet.merge_range("A33:D33", "3. Payment terms", section)
for column, text in zip("ABCD", ("Stage", "When", "Share", "Amount")):
    sheet.write(f"{column}34", text, head)
stages = [("Advance", "With the order", 0.2), ("Material", "Before material leaves our store", 0.5),
          ("Installation", "After the system is installed", 0.2)]
for row, (stage, when, part) in enumerate(stages, start=35):
    sheet.write(f"A{row}", stage, fill)
    sheet.write(f"B{row}", when, fill)
    sheet.write(f"C{row}", part, fill_percent)
    sheet.data_validation(f"C{row}", percent)
    sheet.write_formula(f"D{row}", f"=ROUND(D28*C{row},2)", money, round(total * part, 2))
sheet.write("A38", "Balance", fill)
sheet.write("B38", "When the net meter is installed", fill)
sheet.write_formula("C38", "=1-SUM(C35:C37)", style(num_format="0.0#%", align="right", **BOX), 0.1)
sheet.write_formula("D38", "=ROUND(D28-SUM(D35:D37),2)", money, round(total * 0.1, 2))
sheet.merge_range("F34:G36", "", warning)
sheet.write_formula("F34", '=IF(SUM(C35:C37)>1,"The payment shares are more than 100%. Please correct them."," ")', warning, " ")

# Terms
sheet.merge_range("A40:D40", "4. Not included, and terms", section)
terms = [
    "Not included: extra cable, civil work, load change charges, DISCOM fees.",
    "Time: installation within the agreed days after the advance and the approvals.",
    "GST is charged at the rate that applies on the date of supply.",
    "Generation depends on shade, dust and weather. Any figure we give is an estimate.",
]
for row, text in enumerate(terms, start=41):
    sheet.merge_range(f"A{row}:D{row}", text, fill)
sheet.set_row(46, 34)
sheet.merge_range("A47:B47", "Customer signature and date", style(top=1, valign="top"))
sheet.merge_range("C47:D47", "For your company: name, signature, stamp", style(top=1, valign="top"))
sheet.print_area("A1:D47")

# Help
guide = book.add_worksheet("How to use")
guide.hide_gridlines(2)
guide.set_column("A:A", 105)
big = style(bold=True, font_size=14, font_color="#1B365D")
body = style(text_wrap=True)
rows = [
    ("Solar quotation format with GST", big),
    ("1. Fill in the yellow cells on the sheet \"Quotation\". Everything in the file is sample data, so replace all of it.", body),
    ("2. Put the price and the choices in the Settings box on the right. It is not printed.", body),
    ("3. Check the totals, then print the sheet or save it as a PDF. It fits on one A4 page.", body),
    ("4. The date changes to today's date when you open the file. Type the date over it before you send the quotation.", body),
    ("", body),
    ("How the GST is calculated", big),
    ("When the same company sells the solar system and installs it, 70% of the price counts as goods (GST 5%) and 30% as services (GST 18%). Together that is 8.9% of the price before GST.", body),
    ("Source: GST rate notification 9/2025 of 17 September 2025, Schedule I, entry 437. Rates checked on 24 December 2026.", body),
    ("Subsidy for homes under PM Surya Ghar: ₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 for 3 kW or more. It can change and can differ by state. Check pmsuryaghar.gov.in before you quote.", body),
    ("If you sell material without installation, each item has its own GST rate. This format is general information, not tax advice. Confirm your method with your CA.", body),
    ("", body),
    ("Online version, for a quick answer on the phone:", body),
]
for row, (text, row_style) in enumerate(rows):
    guide.write(row, 0, text, row_style)
    if len(text) > 110:
        guide.set_row(row, 28)
guide.write_url(len(rows), 0, "https://techhind.in/tools/solar-gst-calculator", style(font_color="#0563C1", underline=1))
guide.set_paper(9)
guide.fit_to_pages(1, 0)

book.close()
print(f"Saved {TARGET.name}: {TARGET.stat().st_size // 1024} KB")
