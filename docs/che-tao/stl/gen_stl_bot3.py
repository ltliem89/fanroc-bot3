#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sinh 5 file STL ASCII con thieu cho Bot 3 / Mau C (Lenh 03, P0-03).
Nguon so DUY NHAT: PETG_STL_LIST + SUB_PARTS_56 + MODEL_C_MODULES trong
src/data/thingbotSpecs.ts + VERIFICATION_BOT3.md §7.6 (toa do ngon kep).
QUY TAC: chi dung so co trong nguon. So gia dinh tam deu ghi ro trong ten solid
va trong DANH-MUC-PETG.md; file nao cho do thi ghi CHUA DAT, khong bao dat.
Kiem tra sau khi sinh: python3 /tmp/verify_stl.py <file> (doc vertices, tinh bbox).

Chay: python3 gen_stl_bot3.py  (ghi ra thu muc hien tai)
"""
import math
import sys

# ---------------------------------------------------------------- mesh co ban
class Mesh:
    def __init__(self):
        self.tris = []  # list of (a,b,c), moi dinh la (x,y,z)
    def tri(self, a, b, c):
        self.tris.append((a, b, c))
    def quad(self, a, b, c, d):
        self.tri(a, b, c); self.tri(a, c, d)
    def box(self, x0, y0, z0, x1, y1, z1):
        v = [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),
             (x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        self.quad(v[3], v[2], v[1], v[0])  # day -Z
        self.quad(v[4], v[5], v[6], v[7])  # nap +Z
        self.quad(v[0], v[1], v[5], v[4])  # y0 -Y
        self.quad(v[2], v[3], v[7], v[6])  # y1 +Y
        self.quad(v[1], v[2], v[6], v[5])  # x1 +X
        self.quad(v[3], v[0], v[4], v[7])  # x0 -X
    def box_rot_y(self, cx, cy, cz, sx, sy, sz, theta):
        """Hop xoay quanh truc Y (goc theta, chieu three.js): tinh 8 dinh roi
        dung dung thu tu mat cua box() truc giao (xoay bao toan huong)."""
        hx, hy, hz = sx/2.0, sy/2.0, sz/2.0
        c, s = math.cos(theta), math.sin(theta)
        def R(x, y, z):
            return (cx + x*c + z*s, cy + y, cz - x*s + z*c)
        v = [R(-hx,-hy,-hz), R(hx,-hy,-hz), R(hx,hy,-hz), R(-hx,hy,-hz),
             R(-hx,-hy,hz), R(hx,-hy,hz), R(hx,hy,hz), R(-hx,hy,hz)]
        self.quad(v[3], v[2], v[1], v[0])
        self.quad(v[4], v[5], v[6], v[7])
        self.quad(v[0], v[1], v[5], v[4])
        self.quad(v[2], v[3], v[7], v[6])
        self.quad(v[1], v[2], v[6], v[5])
        self.quad(v[3], v[0], v[4], v[7])
    def cylinder_y(self, cx, cy0, cz, r, h, n=18):
        """Tru tron truc Y: tam (cx,cz), y tu cy0 toi cy0+h, n canh."""
        y1 = cy0 + h
        bot = [(cx + r*math.cos(2*math.pi*i/n), cy0,
                cz + r*math.sin(2*math.pi*i/n)) for i in range(n)]
        top = [(x, y1, z) for (x, _, z) in bot]
        for i in range(n):
            j = (i+1) % n
            self.quad(bot[i], top[i], top[j], bot[j])
            self.tri((cx, cy0, cz), bot[i], bot[j])
            self.tri((cx, y1, cz), top[j], top[i])
    def cylinder_x(self, cx0, cy, cz, r, h, n=32):
        """Tru tron truc X: tam (cy,cz), x tu cx0 toi cx0+h, n canh.
        (LENH 06: cho dia cam S4 — kiem winding bang signed_volume().)"""
        x1 = cx0 + h
        bot = [(cx0, cy + r*math.cos(2*math.pi*i/n),
                cz + r*math.sin(2*math.pi*i/n)) for i in range(n)]
        top = [(x1, y, z) for (_, y, z) in bot]
        for i in range(n):
            j = (i+1) % n
            self.quad(bot[i], bot[j], top[j], top[i])
            self.tri((cx0, cy, cz), bot[j], bot[i])
            self.tri((x1, cy, cz), top[i], top[j])
    def prism_z(self, pts, z0, z1):
        """Lang tru dung: pts = [(x,y),...] CCW, day z0, nap z1."""
        n = len(pts)
        c = (sum(p[0] for p in pts)/n, sum(p[1] for p in pts)/n)
        for i in range(n):
            a = pts[i]; b = pts[(i+1) % n]
            self.quad((a[0],a[1],z0),(b[0],b[1],z0),(b[0],b[1],z1),(a[0],a[1],z1))
            self.tri((c[0],c[1],z0),(b[0],b[1],z0),(a[0],a[1],z0))
            self.tri((c[0],c[1],z1),(a[0],a[1],z1),(b[0],b[1],z1))
    def prism_y(self, pts_xz, y0, y1):
        """Lang tru ngang: pts_xz = [(x,z),...] CCW trong mat phang (x,z),
        keo dai theo Y tu y0 toi y1. (Da kiem chieu winding bang the tich co dau.)"""
        n = len(pts_xz)
        cx = sum(p[0] for p in pts_xz)/n
        cz = sum(p[1] for p in pts_xz)/n
        for i in range(n):
            ax, az = pts_xz[i]
            bx, bz = pts_xz[(i+1) % n]
            A = (ax, y0, az); B = (bx, y0, bz)
            C = (bx, y1, bz); D = (ax, y1, az)
            self.quad(A, D, C, B)  # mat ben, huong ra ngoai
            self.tri((cx, y1, cz), (bx, y1, bz), (ax, y1, az))  # nap y1 (+Y)
            self.tri((cx, y0, cz), (ax, y0, az), (bx, y0, bz))  # day y0 (-Y)
    def signed_volume(self):
        v = 0.0
        for (a, b, c) in self.tris:
            v += (a[0]*(b[1]*c[2]-b[2]*c[1]) - a[1]*(b[0]*c[2]-b[2]*c[0])
                  + a[2]*(b[0]*c[1]-b[1]*c[0])) / 6.0
        return v
    def write(self, path, solid_name):
        with open(path, "w", encoding="utf-8") as f:
            f.write(f"solid {solid_name}\n")
            for (a, b, c) in self.tris:
                ux, uy, uz = b[0]-a[0], b[1]-a[1], b[2]-a[2]
                vx, vy, vz = c[0]-a[0], c[1]-a[1], c[2]-a[2]
                nx, ny, nz = uy*vz-uz*vy, uz*vx-ux*vz, ux*vy-uy*vx
                L = math.sqrt(nx*nx+ny*ny+nz*nz) or 1.0
                f.write(f"  facet normal {nx/L:.6f} {ny/L:.6f} {nz/L:.6f}\n")
                f.write("    outer loop\n")
                for p in (a, b, c):
                    f.write(f"      vertex {p[0]:.6f} {p[1]:.6f} {p[2]:.6f}\n")
                f.write("    endloop\n  endfacet\n")
            f.write(f"endsolid {solid_name}\n")
        print(f"  -> {path}: {len(self.tris)} facet, the tich co dau {self.signed_volume():.1f} mm3")

def circle_pts(cx, cy, r, n, a0=0.0):
    return [(cx + r*math.cos(a0 + 2*math.pi*i/n),
             cy + r*math.sin(a0 + 2*math.pi*i/n)) for i in range(n)]

# ---------------------------------------------------------------- banh rang
def spur_gear(path, solid_name, Z, m, thick, bore_d=None):
    """Banh rang tru thang, rang hinh thang xap xi (goc ap luc 20 do chuan).
    rp = m*Z/2; ro = rp + m (khop spec: Z48 -> D62,5; Z12 -> D17,5);
    rr = rp - 1,25*m. Chan rang kep goc <= 0,48*pitch de khong chong rang ke."""
    rp = m*Z/2.0
    ro = rp + m
    rr = rp - 1.25*m
    tan20 = math.tan(math.radians(20))
    da = 2*math.pi/Z
    half_pitch = math.pi*m/4.0
    def half_thick(r):
        # Nua be day rang tai ban kinh r: rong dan khi xuong duoi vong pitch
        # (r < rp), hep dan khi ra ngoai (r > rp) — goc ap luc 20 do.
        return max(0.05, half_pitch + (rp - r)*tan20)
    mesh = Mesh()
    n = 48
    outer = circle_pts(0, 0, rr, n)
    if bore_d:
        rb = bore_d/2.0
        inner = circle_pts(0, 0, rb, 24)
        for i in range(n):
            a = outer[i]; b = outer[(i+1) % n]
            mesh.quad((a[0],a[1],0),(b[0],b[1],0),(b[0],b[1],thick),(a[0],a[1],thick))
        for i in range(24):
            a = inner[i]; b = inner[(i+1) % 24]
            mesh.quad((b[0],b[1],0),(a[0],a[1],0),(a[0],a[1],thick),(b[0],b[1],thick))
        for i in range(24):
            o0 = outer[i*2]; o1 = outer[(i*2+1) % n]; o2 = outer[(i*2+2) % n]
            i0 = inner[i]; i1 = inner[(i+1) % 24]
            # day z=0: winding -Z
            mesh.quad((o0[0],o0[1],0),(i0[0],i0[1],0),(i1[0],i1[1],0),(o1[0],o1[1],0))
            mesh.tri((o2[0],o2[1],0),(o1[0],o1[1],0),(i1[0],i1[1],0))
            # nap z=thick: winding +Z
            mesh.quad((i0[0],i0[1],thick),(o0[0],o0[1],thick),(o1[0],o1[1],thick),(i1[0],i1[1],thick))
            mesh.tri((i1[0],i1[1],thick),(o1[0],o1[1],thick),(o2[0],o2[1],thick))
    else:
        mesh.prism_z(outer, 0, thick)
    rb_tooth = rr - 0.05  # chim 0,05 mm vao dia goc de lien khoi chac
    for k in range(Z):
        a0 = k*da
        hr = min(half_thick(rb_tooth), 0.48*da*rb_tooth)
        ht = half_thick(ro)
        p1 = (rb_tooth*math.cos(a0-hr/rb_tooth), rb_tooth*math.sin(a0-hr/rb_tooth))
        p2 = (rb_tooth*math.cos(a0+hr/rb_tooth), rb_tooth*math.sin(a0+hr/rb_tooth))
        p3 = (ro*math.cos(a0+ht/ro), ro*math.sin(a0+ht/ro))
        p4 = (ro*math.cos(a0-ht/ro), ro*math.sin(a0-ht/ro))
        # Thu tu CCW: chan-trai -> dinh-trai -> dinh-phai -> chan-phai
        mesh.prism_z([p1, p4, p3, p2], 0, thick)
    assert mesh.signed_volume() > 0, f"the tich am — winding sai: {path}"
    mesh.write(path, solid_name)

# ---------------------------------------------------------------- chup che sang C04-6
def hood_c04_6(path):
    """Hop mo day: ngoai 26 x 40 x 38 mm, thanh 2 mm (gia dinh tam, ghi ro trong DANH-MUC).
    Long trong 22 x 36 x 36. Cho GY-31 31x31 mm (BOM b09) — vua theo chieu Y (36>31),
    KHONG vua theo chieu X (22<31): phai kiem tra V-10 truoc khi in."""
    m = Mesh()
    m.box(0, 0, 36, 26, 40, 38)      # nap tren (cho thanh ben chim 0,2)
    m.box(0, 0, 0, 2, 40, 36.2)      # thanh ben X-
    m.box(24, 0, 0, 26, 40, 36.2)    # thanh ben X+
    m.box(2, 0, 0, 24, 2, 36.2)      # thanh dau Y-
    m.box(2, 38, 0, 24, 40, 36.2)    # thanh dau Y+
    assert m.signed_volume() > 0
    m.write(path, "C04-6_chup_che_sang_TCS3200_26x40x38_CHUA_DAT_cho_V-10")

# ---------------------------------------------------------------- ngon chan S4 + ga SG90 C06-3
def finger_s4_c06_3(path):
    """KHOI BAO THAM CHIEU 44 x 24 x 16 mm — KHONG PHAI CHI TIET IN DUOC.
    Ly do: SG90 22,5x12,2x22,8 mm (BOM b07) khong the nam gon trong khoi 44x24x16
    voi thanh du day (o 22,5 theo X 24 chi con 0,75 mm moi ben) — hinh dang that cua
    ngon + ga chua du so do, CHO DO V-9. Khoi nay chi de doi chieu kich thuoc bao."""
    m = Mesh()
    m.box(0, 0, 0, 44, 24, 16)
    assert m.signed_volume() > 0
    m.write(path, "C06-3_KHOI_BAO_THAM_CHIEU_44x24x16_CHUA_DAT_cho_V-9_KHONG_IN")

# ---------------------------------------------------------------- cum kep C12-1
def gripper_c12_1(path):
    """Cum kep 2 ngon ranh V kep S3 — ngoai 42 x 40 x 44 mm (PETG_STL_LIST).
    He toa do STL: X = rong 42, Y = dai 40 (yoke 0..12 + ngon 11..40, Lf=28 tinh tu
    mat yoke), Z = cao 44. Ngon tai X = +/-14,5, rong moi ngon 9 mm, cao 16 mm
    (VERIFICATION §7.6: ngon o y -8..+8). Ranh V lon 90 do, SAU TAM 6 mm (cho bong
    D40) — CHO V-C4, chua do sau ranh that. Ranh V nho D10 CHUA VE."""
    m = Mesh()
    # yoke (goi kep): 42 x 12 x 36
    m.box(-21, 0, 0, 21, 12, 36)
    # tam day tren yoke + 2 dia dong bo tam D12 (cho V-C4 / xuat CAD)
    m.box(-21, 0, 39, 21, 12, 44)
    for cx in (-14.5, 14.5):
        m.prism_z(circle_pts(cx, 6, 6, 24), 35, 40)
    # 2 ngon: moi ngon = dai sau + 2 ma + 2 nem cheo tao ranh V 90 do.
    # Mat cat (x,z): hinh chu nhat X 10..19, Z 10..26 tru tam giac V
    # (10,12)-(10,24)-(16,18). Dai sau chim 0,2 mm vao ma/nem de lien khoi.
    def finger(s):
        xc = s*14.5
        xin = xc - 4.5*s   # mat trong (phia tam bong)
        xout = xc + 4.5*s  # mat ngoai
        apex = xin + 6*s   # dinh ranh V (sau tam 6 mm)
        def X(a, b):
            """Doan [a,b] theo chieu X cua ngon (a gan mat trong hon)."""
            return (min(a, b), max(a, b))
        # dai sau: X apex-0,2..xout, Z 10..26, Y 11..40 (chim 1 mm vao yoke)
        x0, x1 = X(apex - 0.2*s, xout)
        m.box(x0, 11, 10, x1, 40, 26)
        # ma duoi: X xin..apex, Z 10..12
        x0, x1 = X(xin, apex)
        m.box(x0, 11, 10, x1, 40, 12)
        # ma tren: X xin..apex, Z 24..26
        m.box(x0, 11, 24, x1, 40, 26)
        # nem cheo duoi / tren: dinh nghia o khung chuan (ngon phai), doi xung neu s<0
        lo = [(10, 12), (16, 12), (16, 18)]
        hi = [(10, 24), (16, 18), (16, 24)]
        if s < 0:  # doi xung qua X=0 lam dao chieu -> dao thu tu de giu CCW
            lo = [(-x, z) for (x, z) in reversed(lo)]
            hi = [(-x, z) for (x, z) in reversed(hi)]
        m.prism_y(lo, 11, 40)
        m.prism_y(hi, 11, 40)
    finger(+1)
    finger(-1)
    assert m.signed_volume() > 0, "the tich am — winding sai (cum kep)"
    m.write(path, "C12-1_cum_kep_ranh_V_kep_42x40x44_CHUA_DAT_ranh_V_cho_V-C4")

# ---------------------------------------------------------------- ong Doan 3 C11-1 — LENH 05 (R1-a)
def tube_c11_1_l05(path):
    """Ong hop Doan 3 PETG 32x26, dai 180, thanh 2,2 mm, VAT LOM DAY 7 mm (Lenh 05).
    Nguon: geometryBuilders.ts s3OuterShape/s3NotchOuterShape + BUILD_NOTES §12.3.
    He STL: X = chieu dai (tube-local z -180..0 -> X -90..+90), Y = rong 32,
    Z = cao. Doan gan X -15..+90 du tiet dien (Z -13..13, long Z -10,8..10,8);
    doan xa X -90..-15 day nang 7 mm (ngoai Z -6..13, long Z -3,8..10,8).
    Bac vat tai X=-15: 3 tam mong 0,5 mm (2 bien + 1 day) chong 0,5 mm vao
    doan gan — the tich cong don chenh ~0,1% do chong lan, ghi ro o day."""
    m = Mesh()
    def walls(x0, x1, z_out0, z_out1, z_in0, z_in1):
        # tran / day / trai / phai (Y = rong, Z = cao)
        m.box(x0, -16, z_in1, x1, 16, z_out1)   # tran (day 2,2)
        m.box(x0, -16, z_out0, x1, 16, z_in0)   # day (day 2,2)
        m.box(x0, -16, z_in0, x1, -13.8, z_in1)  # trai
        m.box(x0, 13.8, z_in0, x1, 16, z_in1)    # phai
    walls(-15, 90, -13, 13, -10.8, 10.8)   # doan gan du tiet dien
    walls(-90, -15, -6, 13, -3.8, 10.8)    # doan xa vat lom 7 mm
    # bac vat X=-15 (mat cat): 2 dai bien + 1 dai day, day 0,5 theo X
    m.box(-15.5, -16, -13, -14.5, -13.8, -6)
    m.box(-15.5, 13.8, -13, -14.5, 16, -6)
    m.box(-15.5, -13.8, -13, -14.5, 13.8, -10.8)
    assert m.signed_volume() > 0, "the tich am — winding sai (ong Doan 3)"
    m.write(path, "C11-1_ong_doan_3_vat_lom_7mm_180x32x26_Lenh05_R1-a")

# ---------------------------------------------------------------- cum kep C12-1 — LENH 05 Phuong an D
def gripper_c12_1_l05(path):
    """Cum kep Phuong an D (Lenh 05): 1 ham dong cong + 1 ham co dinh V-block.
    Nguon: geometryBuilders.ts C12 (Lenh 05) + BUILD_NOTES §12.1/§12.2.
    Chi PETG trong file nay; KHONG gom: 8 ma cao su ranh V (C12-2, cat tam cao su),
    pin thep O4x24 + tay don thep (b12), servo SG90 S3 (b07, mua san).
    He STL = gripper-local: X rong (tam 0), Y doc tay (dich +7 -> 0..36),
    Z doc ong (dich +23 -> 0..42). Trang thai DONG (open=0)."""
    m = Mesh()
    TY, TZ = 7.0, 24.0  # dich Y/Z ve 0 (z gripper-local -24..+19)
    def B(cx, cy, cz, sx, sy, sz):
        m.box(cx-sx/2, cy+TY-sy/2, cz+TZ-sz/2,
              cx+sx/2, cy+TY+sy/2, cz+TZ+sz/2)
    # --- Ham CO DINH (-X): V-block ---
    B(-23, 0, -10, 3, 14, 28)        # than khoi
    B(-23, 9.5, -12, 3, 33, 10)      # ma dung len gia S3
    B(-21.225, 0, -21.5, 5.75, 14, 3)  # go ngang duoi xich dao
    B(-15.95, 22.5, -12, 21.5, 5, 10)  # tay co tren dinh bong
    # --- Gia S3 (2 tam ngang + dai sau) ---
    B(-16.35, 27.5, -12, 20.7, 3, 22)
    B(16.35, 27.5, -12, 20.7, 3, 22)
    B(0, 27.5, -19.5, 12, 3, 7)
    # --- Gia do pin (tam dung luon DUOI boss + tam tren/duoi + thanh noi) ---
    B(22.25, 7.5, 3.75, 1.5, 27, 3.5)
    B(20.5, 23.5, 8.5, 7, 5, 9)
    B(19.5, -5.5, 7.5, 5, 3, 7)
    B(25, 25.5, 5.5, 4, 1, 15)
    # --- Ham DONG (+X): ngon cong dog-leg, goc nhom tai pin (20,0,10) ---
    m.cylinder_y(20, -1+TY, 10+TZ, 3.5, 20)  # boss r=3,5 quanh pin O4
    # thanh cheo: Box(3,14,11,5) tam (20.5,0.9,5), xoay Y atan2(3,-10)
    m.box_rot_y(20.5, 0.9+TY, 5+TZ, 3, 14, 11.5, math.atan2(3, -10))
    B(23, 8.5, -10, 3, 31, 20)       # thanh doc 3 mm (tam x=23,0)
    B(21.225, 0, -21.5, 5.75, 14, 3)  # go ngang duoi xich dao
    B(16, 22.5, -12, 21.5, 5, 10)     # tay co tren dinh bong
    B(19, 17, 15, 3, 6, 8)            # duoi ngon (vay tren ong Doan 3)
    assert m.signed_volume() > 0, "the tich am — winding sai (cum kep D)"
    m.write(path, "C12-1_cum_kep_Phuong_an_D_1_ham_dong_cong_V-block_Lenh05")

# ---------------------------------------------------------------- ong Doan 3 C11-1 — LENH 06 (them tam dem C11-3)
def tube_c11_1_l06(path):
    """Ong hop Doan 3 Lenh 06 = tube_c11_1_l05 (Lenh 05, giu nguyen) + tam dem
    C11-3 (SUB_PARTS_56, Lenh 06 §5): khung 32x26x15, lo 20x14, tai tube-local
    z -185..-200 (tam -192,5). He STL: X = tube-local z + 90 -> dem o X -110..-95,
    cach dau ong (X=-90) 5 mm — dung vi tri co ha C11-2 (z -180,5..-185, KHONG
    co trong file nay). Dem la khoi ROI (khong lien ong): 4 thanh khung quanh lo
    20x14 (Y -10..10, Z -7..7). Tam dem in rieng roi bat vao co ha."""
    m = Mesh()
    def walls(x0, x1, z_out0, z_out1, z_in0, z_in1):
        m.box(x0, -16, z_in1, x1, 16, z_out1)
        m.box(x0, -16, z_out0, x1, 16, z_in0)
        m.box(x0, -16, z_in0, x1, -13.8, z_in1)
        m.box(x0, 13.8, z_in0, x1, 16, z_in1)
    walls(-15, 90, -13, 13, -10.8, 10.8)
    walls(-90, -15, -6, 13, -3.8, 10.8)
    m.box(-15.5, -16, -13, -14.5, -13.8, -6)
    m.box(-15.5, 13.8, -13, -14.5, 16, -6)
    m.box(-15.5, -13.8, -13, -14.5, 13.8, -10.8)
    # --- Tam dem C11-3 (Lenh 06): khung 4 thanh, X -110..-95 ---
    m.box(-110, -16, 7, -95, 16, 13)     # thanh tren (Z 7..13)
    m.box(-110, -16, -13, -95, 16, -7)   # thanh duoi (Z -13..-7)
    m.box(-110, -16, -7, -95, -10, 7)    # thanh trai (Y -16..-10)
    m.box(-110, 10, -7, -95, 16, 7)      # thanh phai (Y 10..16)
    assert m.signed_volume() > 0, "the tich am — winding sai (ong Doan 3 L06)"
    m.write(path, "C11-1_ong_doan_3_vat_lom_7mm_180x32x26_DEM_C11-3_32x26x15_Lenh06")

# ---------------------------------------------------------------- cum kep C12-1 — LENH 06 (Phuong an D + doi S3/go)
def gripper_c12_1_l06(path):
    """Cum kep Phuong an D, LENH 06 = gripper_c12_1_l05 + 5 doi (nguon:
    geometryBuilders.ts C12 sau Lenh 06 + BUILD_NOTES §13):
    (1) S3 doi +15 mm theo +X: 2 tam gia (-16,35/16,35 -> -1,35/31,35),
    dai sau (0 -> 15); servo SG90 S3 KHONG co trong file (mua san).
    (2) Go kep mat trong doi +1,5 mm (18,35 -> 19,85): 2 go 5,75 -> 4,25 mm
    (tam +/-21,225 -> +/-21,975), bien +1,40 mm (N-P1-23).
    (3) 2 tay co tren dinh bong (mang do ma V co) doi z -12 -> -16,09 (N-P0-08).
    He STL = gripper-local: X rong (tam 0), Y doc tay (dich +7 -> 0..36),
    Z doc ong (dich +23 -> 0..42). Trang thai DONG (open=0).
    KHONG gom: 8 ma cao su ranh V (C12-2), pin thep O4x24 + tay don thep (b12),
    servo SG90 S3 (b07). CANH BAO: sau doi +15X, tam gia phai S3 (X 21..41,7)
    khong con chong len thanh ong Doan 3 (X +/-16) — kiem lai mep vit >=3 mm
    o bench/CAD review (BUILD_NOTES §13)."""
    m = Mesh()
    TY, TZ = 7.0, 24.0
    def B(cx, cy, cz, sx, sy, sz):
        m.box(cx-sx/2, cy+TY-sy/2, cz+TZ-sz/2,
              cx+sx/2, cy+TY+sy/2, cz+TZ+sz/2)
    # --- Ham CO DINH (-X): V-block ---
    B(-23, 0, -10, 3, 14, 28)        # than khoi
    B(-23, 9.5, -12, 3, 33, 10)      # ma dung len gia S3
    B(-21.975, 0, -21.5, 4.25, 14, 3)  # go ngang duoi xich dao (LENH 06: 4,25)
    B(-15.95, 22.5, -16.09, 21.5, 5, 10)  # tay co tren dinh bong (LENH 06: z -16,09)
    # --- Gia S3 (2 tam ngang + dai sau) — LENH 06: +15X ---
    B(-1.35, 27.5, -12, 20.7, 3, 22)
    B(31.35, 27.5, -12, 20.7, 3, 22)
    B(15, 27.5, -19.5, 12, 3, 7)
    # --- Gia do pin (tam dung luon DUOI boss + tam tren/duoi + thanh noi) ---
    B(22.25, 7.5, 3.75, 1.5, 27, 3.5)
    B(20.5, 23.5, 8.5, 7, 5, 9)
    B(19.5, -5.5, 7.5, 5, 3, 7)
    B(25, 25.5, 5.5, 4, 1, 15)
    # --- Ham DONG (+X): ngon cong dog-leg, goc nhom tai pin (20,0,10) ---
    m.cylinder_y(20, -1+TY, 10+TZ, 3.5, 20)  # boss r=3,5 quanh pin O4
    m.box_rot_y(20.5, 0.9+TY, 5+TZ, 3, 14, 11.5, math.atan2(3, -10))
    B(23, 8.5, -10, 3, 31, 20)       # thanh doc 3 mm (tam x=23,0)
    B(21.975, 0, -21.5, 4.25, 14, 3)  # go ngang duoi xich dao (LENH 06: 4,25)
    B(16, 22.5, -16.09, 21.5, 5, 10)  # tay co tren dinh bong (LENH 06: z -16,09)
    B(19, 17, 15, 3, 6, 8)            # duoi ngon (vay tren ong Doan 3)
    assert m.signed_volume() > 0, "the tich am — winding sai (cum kep D L06)"
    m.write(path, "C12-1_cum_kep_Phuong_an_D_S3_+15X_go_4-25mm_ma_V_co_-16-09_Lenh06")

# ---------------------------------------------------------------- bo cong truot S4 C06-3/4 — LENH 06
def gate_s4_c06_3_l06(path):
    """Bo cong truot S4 (Lenh 06, N-P0-09) sau 3 vong audit — hinh hoc CHOT theo
    geometryBuilders.ts C06 + BUILD_NOTES §13 (khong theo so lenh goc o nhung
    cho audit chung minh va cham; xem ghi chu tung chi tiet duoi day).
    He STL: X = spec X - 90, Y = spec Y - 59, Z = spec Z - 56 (tat ca >= 0).
    Cac khoi ROI (in rieng roi lap): tam truot (2 hop), 2 tru ray, 2 chan bat
    san, dia cam, tru dung + tam do servo S4. KHONG gom: servo SG90 S4 (b07),
    banh rang S4 (theo servo), vit M3 (BOM).
    - Tam truot PETG 3 mm: hop chinh X 149..186, Y 81..84, Z 60..88 + dai
      duoi-phai X 186..192, Y 81..84, Z 60..81 (notch X 186..192 x Z 81..100
      cho pin/boss + ga duoi pin o pickup — E1; dinh tam ha 100 -> 88 vi
      Doan 3 cham day tam o Z=90,3; tam 28 mm van chan bong D40).
    - Tru ray: Box(2,62,3) X 145,5..147,5 / 194..196, Y 81..84, Z 56..118
      (ngoai ong Doan 1 X 148..192 + ngoai boss kep X<=193,5 + duoi puli
      Z>=118,5; dinh tru Z=118 giu tam mo (day 105) 13 mm).
    - Chan bat san: Box(4,5,3,8) Z 56..59 (trai X 145,5..150, phai X 192..196,5).
    - Dia cam: tru tron truc X, tam (140, 66, 143,5), r=22,5, day 3
      (vi tri DONG: tam lech +22,5 mm theo +Z so voi truc S4 (140,66,121)).
      Dia dac, KHONG khoan lo truc — khoan lo O5 tai diem lech tam 22,5 mm
      (tren mep dia) khi lap; tiep xuc cam->tam CHUA CHOT (can tay don
      follower, quyet o bench T2 — xem BUILD_NOTES §13).
    - Ga servo S4: tru dung Box(3,55,24) tam (91,5, 71, 83,5) + tam do
      Box(38,5,4,24) tam (110,75, 72, 113); servo tam (127, 71, 121).
    CANH BAO: tru ray la cong-xon 62 mm chi giang o chan — kiem do cung o
    bench T2 (can nhac tru day 4 mm)."""
    m = Mesh()
    OX, OY, OZ = -90.0, -59.0, -56.0
    def B(x0, y0, z0, x1, y1, z1):
        m.box(x0+OX, y0+OY, z0+OZ, x1+OX, y1+OY, z1+OZ)
    # Tam truot: hop chinh + dai duoi-phai (notch goc tren-phai)
    B(149, 81, 60, 186, 84, 88)
    B(186, 81, 60, 192, 84, 81)
    # 2 tru ray + 2 chan bat san
    B(145.5, 81, 56, 147.5, 84, 118)
    B(194, 81, 56, 196, 84, 118)
    B(145.5, 78, 56, 150, 86, 59)
    B(192, 78, 56, 196.5, 86, 59)
    # Dia cam (truc X): tam spec (140,66,143,5) -> STL (50,7,87,5), r=22,5, day 3
    m.cylinder_x(48.5, 7, 87.5, 22.5, 3, 32)
    # Ga servo S4: tru dung + tam do
    B(90, 59, 56, 93, 83, 111)
    B(91.5, 60, 111, 130, 84, 115)
    assert m.signed_volume() > 0, "the tich am — winding sai (bo cong S4 L06)"
    m.write(path, "C06-3_bo_cong_truot_S4_tam_notch_ray_cam_O45_ga_trai_Lenh06")

if __name__ == "__main__":
    if "l06" in sys.argv:
        # LENH 06: chi xuat lai 3 file theo hinh hoc moi (KHONG in file cu).
        # tube_c11_1_l06 = ong Lenh 05 + tam dem C11-3; gripper_c12_1_l06 =
        # Phuong an D + S3 +15X + go 4,25 mm + ma V co z -16,09;
        # gate_s4_c06_3_l06 = bo cong truot S4 moi (tam notch + ray + cam +
        # ga servo trai), THAY khoi bao finger_s4_c06_3 (KHONG IN).
        # Ham Lenh 05 giu nguyen lam lich su. Ham cylinder_y da sua winding
        # (truoc day am — boss trong file c12-1 Lenh 05 tren dia bi nguoc
        # huong; neu xuat lai Lenh 05 thi file moi se dung).
        print("Sinh STL Bot 3 / Mau C — LENH 06 (chi c11-1 + c12-1 + c06-3 moi):")
        tube_c11_1_l06("c11-1_ong-doan-3_l06.stl")
        gripper_c12_1_l06("c12-1_cum-kep_l06.stl")
        gate_s4_c06_3_l06("c06-3_bo-cong-truot-s4_l06.stl")
        print("Xong. Kiem tra bbox: python3 /tmp/verify_stl.py *_l06.stl")
        sys.exit(0)
    if "l05" in sys.argv:
        # LENH 05: chi xuat lai 2 file theo hinh hoc moi (KHONG in 2 file cu).
        # Ly do script goc khong sinh duoc: khong co ham sinh c11-1; ham
        # gripper_c12_1 cu ve hinh hoc Lenh 03 (yoke + 2 ngon doi xung + banh
        # rang dong bo). Hai ham moi tube_c11_1_l05 / gripper_c12_1_l05 o tren
        # lay so truc tiep tu geometryBuilders.ts (Lenh 05) + BUILD_NOTES §12.
        print("Sinh STL Bot 3 / Mau C — LENH 05 (chi c11-1 + c12-1 moi):")
        tube_c11_1_l05("c11-1_ong-doan-3.stl")
        gripper_c12_1_l05("c12-1_cum-kep.stl")
        print("Xong. Kiem tra bbox: python3 /tmp/verify_stl.py *.stl")
        sys.exit(0)
    print("Sinh STL Bot 3 / Mau C (nguon: PETG_STL_LIST + SUB_PARTS_56):")
    # Z48: m=1,25, pitch D60, ngoai D62,5, day 8; lo truc D6 (o 606ZZ + truc thep D6, C08)
    spur_gear("c08-1_banh-rang-Z48.stl",
              "C08-1_banh_rang_bi_dong_Z48_m1-25_D62-5x8_lo_D6",
              Z=48, m=1.25, thick=8, bore_d=6.0)
    # Z12: m=1,25, pitch D15, ngoai D17,5, day 8; KHONG lo (spline servo cho N-P0-02 + V-9)
    spur_gear("c08-2_pinion-Z12.stl",
              "C08-2_pinion_chu_dong_Z12_m1-25_D17-5x8_KHONG_LO_cho_V-9",
              Z=12, m=1.25, thick=8, bore_d=None)
    # Pinion S1 (C09-2): m=1,25, Z22, pitch D27,5, ngoai D30, day 6; KHONG lo (spline servo cho V-9)
    # Vi tri dong truc moi (dong bo cuoi Lệnh 03, BUILD_NOTES §10.1 + code): arm-local (0,34,-74)
    spur_gear("c09-2_pinion-S1.stl",
              "C09-2_pinion_S1_Z22_m1-25_D30x6_KHONG_LO_cho_V-9",
              Z=22, m=1.25, thick=6, bore_d=None)
    hood_c04_6("c04-6_chup-che-sang.stl")
    finger_s4_c06_3("c06-3_ngon-chan-S4.stl")
    gripper_c12_1("c12-1_cum-kep.stl")
    print("Xong. Kiem tra bbox: python3 /tmp/verify_stl.py *.stl")
