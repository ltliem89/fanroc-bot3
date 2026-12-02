#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Xuat DXF R12 (don vi mm, $INSUNITS=4) cho ca 7 tam laser Bot 3 / Mau C.
Nguon so DUY NHAT: LASER_SHEETS trong src/data/thingbotSpecs.ts (da cap nhat
Lenh 01/02). Moi tam: khung chu nhat + lo tron (tam + D) + o khoet chu nhat
(tam + rong x cao) + ranh truot (2 doan thang + 2 cung ban tron).
Toa do DXF = toa do LASER_SHEETS (goc duoi-trai, X phai, Y len — KHONG lat Y
nhu SVG). Ghi chu nam ngoai khung tam (Y am) de khong anh huong duong cat.

Chay: python3 gen_dxf_bot3.py  (ghi 7 file .dxf ra thu muc hien tai)
Kiem tra: python3 /tmp/verify_dxf.py *.dxf
"""
import math

# (id, ten, vat lieu, day mm, rong, cao, lo tron [(label,x,y,D)], o chu nhat [(label,x,y,w,h)], ranh [(label,x,y,w,h)])
# w,h cua ranh: w = rong (X), h = dai (Y) — ranh chay doc Y.
SHEETS = [
    ("sheet_c01_1", "San bung chinh C01-1", "Formex 10 mm", 10, 240, 222,
     [("M3-FL", 15, 15, 3.2), ("M3-FR", 225, 15, 3.2),
      ("M3-ML", 15, 110, 3.2), ("M3-MR", 225, 110, 3.2),
      ("M3-RL", 15, 205, 3.2), ("M3-RR", 225, 205, 3.2)],
     [("Puli-L1F", 120, 104, 44, 24), ("Puli-L1R", 120, 180, 44, 24),
      ("Puli-L2R", 170, 180, 44, 24), ("Puli-L2F", 170, 38, 44, 24)],
     []),
    ("sheet_c01_4", "Hai ma hong truoc C01-4", "Formex 10 mm", 10, 260, 62,
     [("Truc-M3", 15, 22, 6.4),
      ("M3-1", 50, 27, 3.2), ("M3-2", 128, 27, 3.2),
      ("M3-3", 210, 27, 3.2), ("M3-4", 248, 27, 3.2)],
     [], []),
    ("sheet_c01_3", "Dam vat truoc + canh tuong sau C01-3/C01-2", "Formex 10 mm", 10, 220, 66,
     [("M3-L1", 12, 11, 3.2), ("M3-R1", 208, 11, 3.2),
      ("M3-L2", 25, 52, 3.2), ("M3-R2", 195, 52, 3.2)],
     [], []),
    ("sheet_c04_1", "Tam doc 30 do + tuong doc + pheu C04-1..3", "Formex 10 mm", 10, 110, 140,
     [("M3-D1", 12, 20, 3.2), ("M3-D2", 98, 20, 3.2),
      ("M3-D3", 12, 115, 3.2), ("M3-D4", 98, 115, 3.2)],
     [], []),
    ("sheet_c05_u", "Vach ranh Lan 1/2 + Nap Mica + San cua U C05-2..4/6 (R=25 DA CHOT)", "Mica 5 mm", 5, 196, 170,
     [("M3-N1", 10, 12, 3.2), ("M3-N2", 186, 12, 3.2),
      ("M3-N3", 10, 155, 3.2), ("M3-N4", 186, 155, 3.2)],
     [("TCS-Win", 28, 54, 28, 28)],
     []),
    ("sheet_c07_1", "Hai tru thap sau + giang cheo C07-1/3", "Formex 10 mm", 10, 140, 192,
     [("O-Truc-S2", 20, 154, 16.0),
      ("M3-B1", 10, 14, 3.2), ("M3-B2", 32, 14, 3.2),
      ("M3-G1", 95, 25, 3.2), ("M3-G2", 95, 140, 3.2)],
     [], []),
    ("sheet_c14_1", "Khay mach ThingBot C14-1 (CHO V-1 — KHONG CAT TRUOC KHI DO)", "Mica 5 mm", 5, 76, 110,
     [],
     [],
     [("Slot-FL", 14, 22, 3.4, 30), ("Slot-FR", 62, 22, 3.4, 30),
      ("Slot-RL", 14, 88, 3.4, 30), ("Slot-RR", 62, 88, 3.4, 30)]),
]

def fmt(v):
    s = f"{v:.4f}".rstrip("0").rstrip(".")
    return s if s not in ("", "-0") else "0"

class DXF:
    def __init__(self):
        self.lines = []
    def g(self, code, value):
        self.lines.append(str(code))
        self.lines.append(str(value))
    def text(self, x, y, s, h=5.0, layer="NOTES"):
        self.g(0, "TEXT"); self.g(8, layer)
        self.g(10, fmt(x)); self.g(20, fmt(y)); self.g(30, "0")
        self.g(40, fmt(h)); self.g(1, s); self.g(7, "STANDARD")
    def line(self, x1, y1, x2, y2, layer):
        self.g(0, "LINE"); self.g(8, layer)
        self.g(10, fmt(x1)); self.g(20, fmt(y1)); self.g(30, "0")
        self.g(11, fmt(x2)); self.g(21, fmt(y2)); self.g(31, "0")
    def circle(self, x, y, r, layer="HOLES"):
        self.g(0, "CIRCLE"); self.g(8, layer)
        self.g(10, fmt(x)); self.g(20, fmt(y)); self.g(30, "0")
        self.g(40, fmt(r))
    def arc(self, x, y, r, a0, a1, layer="HOLES"):
        self.g(0, "ARC"); self.g(8, layer)
        self.g(10, fmt(x)); self.g(20, fmt(y)); self.g(30, "0")
        self.g(40, fmt(r)); self.g(50, fmt(a0)); self.g(51, fmt(a1))
    def rect(self, x, y, w, h, layer):
        x0, y0, x1, y1 = x-w/2, y-h/2, x+w/2, y+h/2
        self.line(x0, y0, x1, y0, layer); self.line(x1, y0, x1, y1, layer)
        self.line(x1, y1, x0, y1, layer); self.line(x0, y1, x0, y0, layer)
    def slot_y(self, x, y, w, h):
        """Ranh truot dai doc Y: 2 doan thang dung + 2 cung ban tron o 2 dau."""
        r = w/2.0
        y0, y1 = y-h/2+r, y+h/2-r
        self.line(x-r, y0, x-r, y1, "HOLES")
        self.line(x+r, y0, x+r, y1, "HOLES")
        self.arc(x, y1, r, 0, 180, "HOLES")
        self.arc(x, y0, r, 180, 360, "HOLES")

def write_dxf(sid, name, material, thick, w, h, holes, rects, slots):
    d = DXF()
    d.g(0, "SECTION"); d.g(2, "HEADER")
    d.g(9, "$ACADVER"); d.g(1, "AC1009")
    d.g(9, "$INSUNITS"); d.g(70, 4)  # mm
    d.g(0, "ENDSEC")
    d.g(0, "SECTION"); d.g(2, "TABLES")
    d.g(0, "TABLE"); d.g(2, "LTYPE"); d.g(70, 1)
    d.g(0, "LTYPE"); d.g(2, "CONTINUOUS"); d.g(70, 0)
    d.g(3, ""); d.g(72, 65); d.g(73, 0); d.g(40, "0.0")
    d.g(0, "ENDTAB")
    d.g(0, "TABLE"); d.g(2, "LAYER"); d.g(70, 3)
    for lname, color in (("CUT", 7), ("HOLES", 1), ("NOTES", 3)):
        d.g(0, "LAYER"); d.g(2, lname); d.g(70, 0); d.g(62, color); d.g(6, "CONTINUOUS")
    d.g(0, "ENDTAB")
    d.g(0, "TABLE"); d.g(2, "STYLE"); d.g(70, 1)
    d.g(0, "STYLE"); d.g(2, "STANDARD"); d.g(70, 0); d.g(40, "0.0")
    d.g(41, "1.0"); d.g(50, "0.0"); d.g(71, 0); d.g(42, "0.2"); d.g(3, "txt"); d.g(4, "")
    d.g(0, "ENDTAB")
    d.g(0, "ENDSEC")
    d.g(0, "SECTION"); d.g(2, "ENTITIES")
    # ghi chu (ngoai khung, Y am)
    d.text(0, -8, f"{sid} - {name}", 5.0)
    d.text(0, -16, f"Vat lieu: {material} - day {thick} mm - kho {w}x{h} mm - dung sai +-0,5 mm - kerf CHUA DO", 4.0)
    d.text(0, -24, "1 unit = 1 mm. Goc duoi-trai, X phai, Y len. CAM cat truoc khi do xong 4 gate P0 (V-29, V-1, V-C1, V-C2).", 4.0)
    # khung tam
    d.line(0, 0, w, 0, "CUT"); d.line(w, 0, w, h, "CUT")
    d.line(w, h, 0, h, "CUT"); d.line(0, h, 0, 0, "CUT")
    # lo tron
    for (_label, x, y, dia) in holes:
        d.circle(x, y, dia/2.0)
    # o khoet chu nhat
    for (_label, x, y, rw, rh) in rects:
        d.rect(x, y, rw, rh, "HOLES")
    # ranh truot
    for (_label, x, y, rw, rh) in slots:
        d.slot_y(x, y, rw, rh)
    d.g(0, "ENDSEC"); d.g(0, "EOF")
    path = f"{sid}.dxf"
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(d.lines) + "\n")
    n_ent = sum(1 for v in d.lines if v in ("LINE", "CIRCLE", "ARC", "TEXT"))
    print(f"  -> {path}: {n_ent} entities ({len(holes)} lo, {len(rects)} o, {len(slots)} ranh)")

if __name__ == "__main__":
    print("Xuat DXF Bot 3 / Mau C (nguon: LASER_SHEETS):")
    for s in SHEETS:
        write_dxf(*s)
    print("Xong. Kiem tra: python3 /tmp/verify_dxf.py *.dxf")
