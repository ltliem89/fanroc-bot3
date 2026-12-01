import * as THREE from "three";
import { ProceduralTextureSet } from "./textures";

export interface RobotMaterialLibrary {
  formexWhite: THREE.MeshStandardMaterial;
  formexEdge: THREE.MeshStandardMaterial;
  micaClear: THREE.MeshPhysicalMaterial;
  micaTintBlue: THREE.MeshPhysicalMaterial;
  petgNavy: THREE.MeshStandardMaterial;
  petgCobalt: THREE.MeshStandardMaterial;
  petgSlate: THREE.MeshStandardMaterial;
  petgOrange: THREE.MeshStandardMaterial;
  petgTeal: THREE.MeshStandardMaterial;
  ttYellow: THREE.MeshStandardMaterial;
  servoBlack: THREE.MeshStandardMaterial;
  servoBlue: THREE.MeshStandardMaterial;
  metalSteel: THREE.MeshStandardMaterial;
  metalBrass: THREE.MeshStandardMaterial;
  rubberBlack: THREE.MeshStandardMaterial;
  conveyorBelt: THREE.MeshStandardMaterial;
  intakeRoller: THREE.MeshStandardMaterial;
  pcbBoard: THREE.MeshStandardMaterial;
  batteryBlue: THREE.MeshStandardMaterial;
  sensorHood: THREE.MeshStandardMaterial;
  sensorLed: THREE.MeshStandardMaterial;
  flagPole: THREE.MeshStandardMaterial;
  flagCloth: THREE.MeshStandardMaterial;
  ballOrange: THREE.MeshStandardMaterial;
  ballGreen: THREE.MeshStandardMaterial;
  cableRope: THREE.MeshStandardMaterial;
  allMaterials: THREE.Material[];
  dispose: () => void;
}

export function createRobotMaterials(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean
): RobotMaterialLibrary {
  const formexWhite = new THREE.MeshStandardMaterial({
    color: 0xf4f7fb,
    map: textures.formexAlbedo,
    bumpMap: textures.formexBump,
    bumpScale: 0.004,
    roughness: 0.78,
    metalness: 0.02,
  });

  const formexEdge = new THREE.MeshStandardMaterial({
    color: 0xdbe3ee,
    roughness: 0.85,
    metalness: 0.0,
  });

  const micaClear = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.08,
    metalness: 0.05,
    transmission: isSoftwareGl ? 0 : 0.72,
    ior: 1.49,
    thickness: 0.06,
    transparent: true,
    opacity: isSoftwareGl ? 0.36 : 0.42,
    depthWrite: false,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const micaTintBlue = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    clearcoat: 0.9,
  });

  const petgNavy = new THREE.MeshStandardMaterial({
    color: 0x1e3a5f,
    bumpMap: textures.petgBump,
    bumpScale: 0.003,
    roughness: 0.44,
    metalness: 0.12,
  });

  const petgCobalt = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    bumpMap: textures.petgBump,
    bumpScale: 0.003,
    roughness: 0.38,
    metalness: 0.14,
  });

  const petgSlate = new THREE.MeshStandardMaterial({
    color: 0x475569,
    bumpMap: textures.petgBump,
    bumpScale: 0.003,
    roughness: 0.48,
    metalness: 0.16,
  });

  const petgOrange = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    bumpMap: textures.petgBump,
    bumpScale: 0.003,
    roughness: 0.36,
    metalness: 0.1,
  });

  const petgTeal = new THREE.MeshStandardMaterial({
    color: 0x0d9488,
    bumpMap: textures.petgBump,
    bumpScale: 0.003,
    roughness: 0.42,
    metalness: 0.1,
  });

  const ttYellow = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.34,
    metalness: 0.05,
  });

  const servoBlack = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.42,
    metalness: 0.15,
  });

  const servoBlue = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.35,
    metalness: 0.08,
  });

  const metalSteel = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.92,
  });

  const metalBrass = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.26,
    metalness: 0.88,
  });

  const rubberBlack = new THREE.MeshStandardMaterial({
    color: 0x1e2024,
    map: textures.tireTread,
    roughness: 0.88,
    metalness: 0.02,
  });

  const conveyorBelt = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.conveyorBelt,
    roughness: 0.72,
    metalness: 0.05,
  });

  const intakeRoller = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.rollerGrip,
    roughness: 0.68,
    metalness: 0.04,
  });

  const pcbBoard = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.thingbotPcb,
    roughness: 0.36,
    metalness: 0.18,
  });

  const batteryBlue = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.32,
    metalness: 0.22,
  });

  const sensorHood = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.7,
    metalness: 0.08,
  });

  const sensorLed = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.0,
  });

  const flagPole = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.32,
    metalness: 0.1,
  });

  const flagCloth = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.flagBanner,
    roughness: 0.62,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const ballOrange = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.26,
    metalness: 0.02,
  });

  const ballGreen = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    roughness: 0.26,
    metalness: 0.02,
  });

  const cableRope = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.55,
    metalness: 0.2,
  });

  const allMaterials: THREE.Material[] = [
    formexWhite,
    formexEdge,
    micaClear,
    micaTintBlue,
    petgNavy,
    petgCobalt,
    petgSlate,
    petgOrange,
    petgTeal,
    ttYellow,
    servoBlack,
    servoBlue,
    metalSteel,
    metalBrass,
    rubberBlack,
    conveyorBelt,
    intakeRoller,
    pcbBoard,
    batteryBlue,
    sensorHood,
    sensorLed,
    flagPole,
    flagCloth,
    ballOrange,
    ballGreen,
    cableRope,
  ];

  // Store original opacity / transparent flags for clean X-Ray & Isolate restoration
  for (const mat of allMaterials) {
    mat.userData.baseOpacity = mat.opacity;
    mat.userData.baseTransparent = mat.transparent;
    mat.userData.baseDepthWrite = mat.depthWrite;
  }

  return {
    formexWhite,
    formexEdge,
    micaClear,
    micaTintBlue,
    petgNavy,
    petgCobalt,
    petgSlate,
    petgOrange,
    petgTeal,
    ttYellow,
    servoBlack,
    servoBlue,
    metalSteel,
    metalBrass,
    rubberBlack,
    conveyorBelt,
    intakeRoller,
    pcbBoard,
    batteryBlue,
    sensorHood,
    sensorLed,
    flagPole,
    flagCloth,
    ballOrange,
    ballGreen,
    cableRope,
    allMaterials,
    dispose: () => {
      for (const m of allMaterials) {
        m.dispose();
      }
    },
  };
}
