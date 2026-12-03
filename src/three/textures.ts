import * as THREE from "three";

export interface ProceduralTextureSet {
  formexAlbedo: THREE.CanvasTexture;
  formexBump: THREE.CanvasTexture;
  petgBump: THREE.CanvasTexture;
  conveyorBelt: THREE.CanvasTexture;
  tireTread: THREE.CanvasTexture;
  rollerGrip: THREE.CanvasTexture;
  thingbotPcb: THREE.CanvasTexture;
  flagBanner: THREE.CanvasTexture;
  floorGrid: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Formex 10mm matte foamboard micro-grain
  const [fCanvas, fCtx] = makeCanvas(256, 256);
  fCtx.fillStyle = "#f1f5f9";
  fCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const shade = 232 + (i % 20);
    fCtx.fillStyle = `rgb(${shade},${shade + 3},${shade + 7})`;
    fCtx.fillRect(x, y, 2, 2);
  }
  fCtx.strokeStyle = "rgba(148, 163, 184, 0.14)";
  fCtx.lineWidth = 1;
  for (let g = 0; g < 256; g += 32) {
    fCtx.beginPath();
    fCtx.moveTo(g, 0);
    fCtx.lineTo(g, 256);
    fCtx.stroke();
  }
  const formexAlbedo = configureTexture(fCanvas, maxAnisotropy, true, 2, 2);

  // 2. Formex bump map
  const [fbCanvas, fbCtx] = makeCanvas(256, 256);
  fbCtx.fillStyle = "#808080";
  fbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    const x = (i * 59) % 256;
    const y = (i * 113) % 256;
    const v = 116 + (i % 26);
    fbCtx.fillStyle = `rgb(${v},${v},${v})`;
    fbCtx.fillRect(x, y, 2, 2);
  }
  const formexBump = configureTexture(fbCanvas, maxAnisotropy, false, 3, 3);

  // 3. PETG 3D-printed FDM layer lines bump
  const [pCanvas, pCtx] = makeCanvas(128, 256);
  pCtx.fillStyle = "#808080";
  pCtx.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 256; y += 3) {
    pCtx.fillStyle = y % 6 === 0 ? "#9a9a9a" : "#6c6c6c";
    pCtx.fillRect(0, y, 128, 1);
  }
  const petgBump = configureTexture(pCanvas, maxAnisotropy, false, 2, 4);

  // 4. Ribbed PVC conveyor belt (UV scrollable!)
  const [bCanvas, bCtx] = makeCanvas(256, 256);
  bCtx.fillStyle = "#1e293b";
  bCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    bCtx.fillStyle = "#334155";
    bCtx.fillRect(0, y, 256, 5);
    bCtx.fillStyle = "#0f172a";
    bCtx.fillRect(0, y + 5, 256, 2);
  }
  // Center direction chevrons
  bCtx.strokeStyle = "rgba(56, 189, 248, 0.45)";
  bCtx.lineWidth = 4;
  for (let y = 24; y < 256; y += 64) {
    bCtx.beginPath();
    bCtx.moveTo(96, y + 14);
    bCtx.lineTo(128, y);
    bCtx.lineTo(160, y + 14);
    bCtx.stroke();
  }
  const conveyorBelt = configureTexture(bCanvas, maxAnisotropy, true, 1, 5);

  // 5. Rubber tire tread for Ø65 HSHOP yellow off-road wheels
  const [tCanvas, tCtx] = makeCanvas(256, 512);
  tCtx.fillStyle = "#141518";
  tCtx.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 512; y += 32) {
    // Left staggered off-road lug block
    tCtx.fillStyle = "#26282e";
    tCtx.beginPath();
    tCtx.moveTo(14, y + 3);
    tCtx.lineTo(118, y + 7);
    tCtx.lineTo(114, y + 25);
    tCtx.lineTo(14, y + 22);
    tCtx.closePath();
    tCtx.fill();

    // Right staggered off-road lug block (offset by half pitch)
    tCtx.beginPath();
    tCtx.moveTo(138, (y + 19) % 512);
    tCtx.lineTo(242, (y + 15) % 512);
    tCtx.lineTo(242, (y + 34) % 512);
    tCtx.lineTo(142, (y + 38) % 512);
    tCtx.closePath();
    tCtx.fill();

    // Center sipes / groove highlights
    tCtx.strokeStyle = "#090a0c";
    tCtx.lineWidth = 3;
    tCtx.beginPath();
    tCtx.moveTo(128, y);
    tCtx.lineTo(128, y + 32);
    tCtx.stroke();
  }
  const tireTread = configureTexture(tCanvas, maxAnisotropy, true, 1, 4);

  // 6. Intake roller silicone chevron grip
  const [rCanvas, rCtx] = makeCanvas(256, 128);
  rCtx.fillStyle = "#0f766e";
  rCtx.fillRect(0, 0, 256, 128);
  rCtx.fillStyle = "#14b8a6";
  for (let x = 0; x < 256; x += 24) {
    rCtx.fillRect(x, 0, 10, 128);
  }
  rCtx.fillStyle = "#115e59";
  for (let y = 0; y < 128; y += 16) {
    rCtx.fillRect(0, y, 256, 4);
  }
  const rollerGrip = configureTexture(rCanvas, maxAnisotropy, true, 2, 1);

  // 7. ThingBot ESP32-C3 + Shield PCB silkscreen
  const [pcbCanvas, pcbCtx] = makeCanvas(512, 384);
  pcbCtx.fillStyle = "#0b5d44";
  pcbCtx.fillRect(0, 0, 512, 384);
  // Copper traces
  pcbCtx.strokeStyle = "rgba(34, 197, 94, 0.35)";
  pcbCtx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    pcbCtx.beginPath();
    pcbCtx.moveTo(40 + i * 32, 30);
    pcbCtx.lineTo(40 + i * 32, 160);
    pcbCtx.lineTo(80 + i * 28, 220);
    pcbCtx.lineTo(80 + i * 28, 350);
    pcbCtx.stroke();
  }
  // White border & labels
  pcbCtx.strokeStyle = "#e2e8f0";
  pcbCtx.lineWidth = 4;
  pcbCtx.strokeRect(14, 14, 484, 356);
  // ESP32-C3 shield module rectangle
  pcbCtx.fillStyle = "#cbd5e1";
  pcbCtx.fillRect(180, 105, 150, 130);
  pcbCtx.fillStyle = "#1e293b";
  pcbCtx.font = "bold 22px monospace";
  pcbCtx.fillText("THINGBOT", 196, 155);
  pcbCtx.font = "16px monospace";
  pcbCtx.fillText("ESP32-C3", 204, 185);
  pcbCtx.fillText("MODEL C", 210, 212);

  // Port labels
  pcbCtx.fillStyle = "#f8fafc";
  pcbCtx.font = "bold 16px monospace";
  pcbCtx.fillText("M1  M2  M3  M4", 36, 48);
  pcbCtx.fillText("S1  S2  S3  S4  [S5 SPARE]", 36, 352);
  pcbCtx.fillStyle = "#fde047";
  pcbCtx.fillText("IO0/IO1 TCS3200", 336, 48);
  pcbCtx.fillText("2S 7.4V", 390, 290);
  const thingbotPcb = configureTexture(pcbCanvas, maxAnisotropy, true, 1, 1);

  // 8. FANROC Competition Flag banner
  const [flCanvas, flCtx] = makeCanvas(256, 160);
  flCtx.fillStyle = "#0369a1";
  flCtx.fillRect(0, 0, 256, 160);
  flCtx.fillStyle = "#06b6d4";
  flCtx.beginPath();
  flCtx.moveTo(0, 120);
  flCtx.lineTo(256, 36);
  flCtx.lineTo(256, 160);
  flCtx.lineTo(0, 160);
  flCtx.closePath();
  flCtx.fill();
  flCtx.fillStyle = "#ffffff";
  flCtx.font = "bold 36px sans-serif";
  flCtx.fillText("FANROC", 28, 76);
  flCtx.font = "bold 22px monospace";
  flCtx.fillStyle = "#fef08a";
  flCtx.fillText("MODEL C", 28, 118);
  const flagBanner = configureTexture(flCanvas, maxAnisotropy, true, 1, 1);

  // 9. Studio Engineering Floor Blueprint Grid (100mm major / 20mm minor)
  const [gCanvas, gCtx] = makeCanvas(512, 512);
  gCtx.fillStyle = "#dde5ee";
  gCtx.fillRect(0, 0, 512, 512);
  gCtx.strokeStyle = "rgba(100, 116, 139, 0.14)";
  gCtx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    gCtx.beginPath();
    gCtx.moveTo(i, 0);
    gCtx.lineTo(i, 512);
    gCtx.stroke();
    gCtx.beginPath();
    gCtx.moveTo(0, i);
    gCtx.lineTo(512, i);
    gCtx.stroke();
  }
  gCtx.strokeStyle = "rgba(71, 85, 105, 0.30)";
  gCtx.lineWidth = 2;
  gCtx.strokeRect(0, 0, 512, 512);
  const floorGrid = configureTexture(gCanvas, maxAnisotropy, true, 16, 16);

  // 10. Soft radial contact shadow beneath robot
  const [sCanvas, sCtx] = makeCanvas(256, 256);
  const grad = sCtx.createRadialGradient(128, 128, 18, 128, 128, 122);
  grad.addColorStop(0, "rgba(15, 23, 42, 0.42)");
  grad.addColorStop(0.55, "rgba(15, 23, 42, 0.22)");
  grad.addColorStop(1, "rgba(15, 23, 42, 0.0)");
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 256, 256);
  const contactShadow = new THREE.CanvasTexture(sCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;
  contactShadow.needsUpdate = true;

  return {
    formexAlbedo,
    formexBump,
    petgBump,
    conveyorBelt,
    tireTread,
    rollerGrip,
    thingbotPcb,
    flagBanner,
    floorGrid,
    contactShadow,
    dispose: () => {
      formexAlbedo.dispose();
      formexBump.dispose();
      petgBump.dispose();
      conveyorBelt.dispose();
      tireTread.dispose();
      rollerGrip.dispose();
      thingbotPcb.dispose();
      flagBanner.dispose();
      floorGrid.dispose();
      contactShadow.dispose();
    },
  };
}
