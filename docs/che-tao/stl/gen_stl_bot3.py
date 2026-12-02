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

if __name__ == "__main__":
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
