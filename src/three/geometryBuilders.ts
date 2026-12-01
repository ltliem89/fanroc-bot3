import * as THREE from "three";
import { MODEL_C_MODULES, SPEC_C } from "../data/thingbotSpecs";
import { RobotMaterialLibrary } from "./materials";

export const MM = 0.01; // 100 mm = 1.0 Three.js unit

/**
 * Hệ tọa độ §C.3 -> Three.js:
 *  Spec X (0..240, trái->phải nhìn từ sau) -> wx = (x - 120) * MM
 *  Spec Y (0=trước, 260=sau, <0=phía trước mũi xe) -> wz = (y - 130) * MM
 *  Spec Z (0=sàn, hướng lên) -> wy = z * MM
 */
export function toWorldX(xMm: number): number {
  return (xMm - 120) * MM;
}
export function toWorldY(zMm: number): number {
  return zMm * MM;
}
export function toWorldZ(yMm: number): number {
  return (yMm - 130) * MM;
}

export interface AnimatedParts {
  intakeRollerMesh: THREE.Group;
  wheels: THREE.Group[];
  drivePulleys: THREE.Mesh[];
  gatePivot: THREE.Group;
  armPivotGroup: THREE.Group;
  armStage1Group: THREE.Group;
  armStage2Group: THREE.Group;
  armStage3Group: THREE.Group;
  gripperGroup: THREE.Group;
  jawLeft: THREE.Group;
  jawRight: THREE.Group;
  flagGroup: THREE.Group;
  gripperBallMesh: THREE.Mesh;
  sensorLedMesh: THREE.Mesh;
  queueBalls: Array<{
    mesh: THREE.Mesh;
    color: "orange" | "green";
    progress: number; // 0..1 along intake->ramp->lane1->uturn->lane2->station
  }>;
  scoredBalls: {
    r1: THREE.Mesh;
    r2: THREE.Mesh;
    r3: THREE.Mesh;
    fire: THREE.Mesh[];
  };
  plantedFlag: THREE.Group;
}

export interface BuiltModelC {
  root: THREE.Group;
  moduleGroups: Map<string, THREE.Group>;
  animated: AnimatedParts;
  arenaGroup: THREE.Group;
  r01BoxGroup: THREE.Group;
  dimensionGroup: THREE.Group;
  guideLinesGroup: THREE.Group;
  dispose: () => void;
}

function tagModule(group: THREE.Group, moduleId: string) {
  const spec = MODEL_C_MODULES.find((m) => m.id === moduleId);
  group.name = moduleId;
  group.userData.moduleId = moduleId;
  group.userData.basePosition = group.position.clone();
  group.userData.explodeOffset = spec
    ? new THREE.Vector3(...spec.explodeOffset)
    : new THREE.Vector3();
  group.traverse((obj) => {
    obj.userData.moduleId = moduleId;
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      m.castShadow = true;
      m.receiveShadow = true;
      m.layers.enable(1); // Raycast inspection layer
    }
  });
}

function createSpurGearGeometry(
  teeth: number,
  pitchRadius: number,
  thickness: number,
  boreRadius: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const addendum = pitchRadius * (1.8 / teeth);
  const dedendum = pitchRadius * (2.1 / teeth);
  const outerR = pitchRadius + addendum;
  const rootR = Math.max(boreRadius + 0.02, pitchRadius - dedendum);

  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const step = (Math.PI * 2) / teeth;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.78;
    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

function createTTMotorGroup(mats: RobotMaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  // Yellow gearbox 70 x 22 x 18 mm -> oriented along Z (depth)
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(22 * MM, 18 * MM, 48 * MM),
    mats.ttYellow
  );
  g.add(body);

  // Rear cylindrical silver DC motor can Ø20 x 24 mm
  const can = new THREE.Mesh(
    new THREE.CylinderGeometry(9.5 * MM, 9.5 * MM, 23 * MM, 18),
    mats.metalSteel
  );
  can.rotation.x = Math.PI / 2;
  can.position.z = 35 * MM;
  g.add(can);

  // End cap with brass terminals
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(9.2 * MM, 9.2 * MM, 4 * MM, 18),
    mats.servoBlack
  );
  cap.rotation.x = Math.PI / 2;
  cap.position.z = 47 * MM;
  g.add(cap);

  // Double-D white/steel output shaft Ø5.4 mm
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7 * MM, 2.7 * MM, 36 * MM, 12),
    mats.metalSteel
  );
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(0, 0, -14 * MM);
  g.add(shaft);

  return g;
}

function createServoGroup(
  mats: RobotMaterialLibrary,
  type: "MG996R" | "SG90"
): THREE.Group {
  const g = new THREE.Group();
  const isLarge = type === "MG996R";
  const w = (isLarge ? 20 : 12.2) * MM;
  const h = (isLarge ? 40.7 : 22.8) * MM;
  const l = (isLarge ? 40.5 : 22.5) * MM;

  const caseMesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, l),
    isLarge ? mats.servoBlack : mats.servoBlue
  );
  g.add(caseMesh);

  // Mounting ears flange
  const flange = new THREE.Mesh(
    new THREE.BoxGeometry(w + 2 * MM, 2.6 * MM, l + (isLarge ? 14 : 10) * MM),
    isLarge ? mats.servoBlack : mats.servoBlue
  );
  flange.position.y = h * 0.22;
  g.add(flange);

  // Output spline collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry((isLarge ? 6 : 4) * MM, (isLarge ? 6 : 4) * MM, 6 * MM, 16),
    isLarge ? mats.metalBrass : mats.formexWhite
  );
  collar.position.set(0, h / 2 + 3 * MM, -l * 0.25);
  g.add(collar);

  return g;
}

function createWheelGroup(mats: RobotMaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const r = (SPEC_C.wheelDiameter / 2) * MM; // 32.5 mm
  const w = SPEC_C.wheelWidth * MM; // 26 mm

  // Rubber tire
  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r, w, 28),
    mats.rubberBlack
  );
  tire.rotation.z = Math.PI / 2;
  g.add(tire);

  // Yellow rim core
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.72, r * 0.72, w + 0.008, 20),
    mats.ttYellow
  );
  rim.rotation.z = Math.PI / 2;
  g.add(rim);

  // 6 spokes + steel center hub
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.015, r * 1.32, 0.045),
      mats.petgSlate
    );
    spoke.rotation.x = (i / 6) * Math.PI;
    g.add(spoke);
  }

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, w + 0.025, 16),
    mats.metalSteel
  );
  hub.rotation.z = Math.PI / 2;
  g.add(hub);

  return g;
}

function createHollowBoxTube(
  lengthMm: number,
  widthMm: number,
  heightMm: number,
  wallMm: number,
  mat: THREE.Material,
  trimMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const l = lengthMm * MM;
  const w = widthMm * MM;
  const h = heightMm * MM;
  const t = wallMm * MM;

  // 4-wall hollow rectangular tube oriented along -Z (from z=0 to z=-l)
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, t, l), mat);
  top.position.set(0, h / 2 - t / 2, -l / 2);
  g.add(top);

  const bot = new THREE.Mesh(new THREE.BoxGeometry(w, t, l), mat);
  bot.position.set(0, -h / 2 + t / 2, -l / 2);
  g.add(bot);

  const left = new THREE.Mesh(new THREE.BoxGeometry(t, h - 2 * t, l), mat);
  left.position.set(-w / 2 + t / 2, 0, -l / 2);
  g.add(left);

  const right = new THREE.Mesh(new THREE.BoxGeometry(t, h - 2 * t, l), mat);
  right.position.set(w / 2 - t / 2, 0, -l / 2);
  g.add(right);

  // End reinforcement collars + PTFE glide bands
  const collarFront = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.014, h + 0.014, 0.09),
    trimMat
  );
  collarFront.position.set(0, 0, -l + 0.045);
  g.add(collarFront);

  const collarBack = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.014, h + 0.014, 0.09),
    trimMat
  );
  collarBack.position.set(0, 0, -0.045);
  g.add(collarBack);

  return g;
}

/**
 * Computes ball position along the exact Model C ball path:
 * 0.00..0.14: Floor approach into underbelly roller (Y -35..25, Z 20)
 * 0.14..0.34: 30° Ramp (Y 25..130, Z 20..80, X 120)
 * 0.34..0.54: Lane 1 (X 120, Y 130..230, Z 80)
 * 0.54..0.70: U-turn (Y 230..255, X 120..170, Z 80)
 * 0.70..1.00: Lane 2 to Waiting Station (X 170, Y 230..60, Z 80)
 */
export function sampleBallPathWorld(progress: number, out: THREE.Vector3): THREE.Vector3 {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  let xMm = 120;
  let yMm = 0;
  let zMm = 20;

  if (t < 0.14) {
    const u = t / 0.14;
    xMm = 120;
    yMm = THREE.MathUtils.lerp(-40, 25, u);
    zMm = 20;
  } else if (t < 0.34) {
    const u = (t - 0.14) / 0.20;
    xMm = 120;
    yMm = THREE.MathUtils.lerp(25, 130, u);
    zMm = THREE.MathUtils.lerp(20, 80, u);
  } else if (t < 0.54) {
    const u = (t - 0.34) / 0.20;
    xMm = 120;
    yMm = THREE.MathUtils.lerp(130, 230, u);
    zMm = 80;
  } else if (t < 0.70) {
    const u = (t - 0.54) / 0.16;
    const angle = Math.PI - u * Math.PI; // PI -> 0
    // Smooth semicircle connecting X=120 to X=170 around center (145, 230) with r=25, elongated to Y=255
    xMm = 145 + Math.cos(angle) * 25;
    yMm = 230 + Math.sin(angle) * 26;
    zMm = 80;
  } else {
    const u = (t - 0.70) / 0.30;
    xMm = 170;
    yMm = THREE.MathUtils.lerp(230, 60, u);
    zMm = 80;
  }

  return out.set(toWorldX(xMm), toWorldY(zMm), toWorldZ(yMm));
}

export function buildModelCRobot(mats: RobotMaterialLibrary): BuiltModelC {
  const root = new THREE.Group();
  root.name = "ModelC_RobotRoot";

  const moduleGroups = new Map<string, THREE.Group>();
  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposableGeos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposableMats.push(m);
    return m;
  };

  // ============================================================================
  // C01 — KHUNG GẦM & SÀN BỤNG VÁT 30° (Formex 10 mm, Z=46..56, X 0..240, Y 0..260)
  // ============================================================================
  const c01 = new THREE.Group();
  {
    // Main belly deck from Y=30..260 at Z=46..56 (thickness 10 mm), leaving front intake bay clear
    // Left deck section (X 0..95, Y 25..260) & Right deck section (X 145..240, Y 25..260)
    // plus rear deck behind ramp (X 95..145, Y 125..260) so the 30° ramp rises right through the center!
    const leftDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(96 * MM, 10 * MM, 235 * MM)),
      mats.formexWhite
    );
    leftDeck.position.set(toWorldX(48), toWorldY(51), toWorldZ(142.5));
    c01.add(leftDeck);

    const rightDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(96 * MM, 10 * MM, 235 * MM)),
      mats.formexWhite
    );
    rightDeck.position.set(toWorldX(192), toWorldY(51), toWorldZ(142.5));
    c01.add(rightDeck);

    const rearCenterDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(52 * MM, 10 * MM, 138 * MM)),
      mats.formexWhite
    );
    rearCenterDeck.position.set(toWorldX(120), toWorldY(51), toWorldZ(191));
    c01.add(rearCenterDeck);

    // Front 30° chamfered bulldozer bevel lip at Z=46..56, Y=0..28 (X 0..20 & 220..240 + top bridge)
    const bevelShape = new THREE.Shape();
    bevelShape.moveTo(0, 0);
    bevelShape.lineTo(28 * MM, 0);
    bevelShape.lineTo(28 * MM, 10 * MM);
    bevelShape.lineTo(10 * MM, 10 * MM);
    bevelShape.closePath();
    const bevelGeo = trackGeo(
      new THREE.ExtrudeGeometry(bevelShape, {
        depth: 240 * MM,
        bevelEnabled: false,
      })
    );
    bevelGeo.rotateY(-Math.PI / 2);
    const frontBevelBridge = new THREE.Mesh(bevelGeo, mats.petgOrange);
    frontBevelBridge.position.set(toWorldX(240), toWorldY(48), toWorldZ(0));
    // Place as upper front bumper beam at Z=56..68 so intake mouth Z=0..46 stays 100% open!
    frontBevelBridge.position.set(toWorldX(240), toWorldY(56), toWorldZ(0));
    c01.add(frontBevelBridge);

    // Side structural walls Formex 10mm (X=0..10 and X=230..240, Z=46..108)
    for (const sideX of [5, 235]) {
      const sideWall = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(10 * MM, 62 * MM, 260 * MM)),
        mats.formexWhite
      );
      sideWall.position.set(toWorldX(sideX), toWorldY(77), toWorldZ(130));
      c01.add(sideWall);

      // Lower front cheek skirt protecting intake roller bearing at Y=0..30, Z=28..46
      const cheek = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(10 * MM, 24 * MM, 36 * MM)),
        mats.formexEdge
      );
      cheek.position.set(toWorldX(sideX), toWorldY(36), toWorldZ(18));
      c01.add(cheek);
    }

    // Rear bumper Formex 10mm (Y=250..260, Z=46..112)
    const rearWall = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(240 * MM, 66 * MM, 10 * MM)),
      mats.formexWhite
    );
    rearWall.position.set(toWorldX(120), toWorldY(79), toWorldZ(255));
    c01.add(rearWall);

    // M3 Instanced Fasteners (24 stainless socket-head bolts across frame perimeter)
    const boltGeo = trackGeo(new THREE.CylinderGeometry(2.6 * MM, 2.6 * MM, 4 * MM, 10));
    const boltCount = 24;
    const bolts = new THREE.InstancedMesh(boltGeo, mats.metalSteel, boltCount);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let i = 0; i < 8; i++) {
      const yMm = 20 + i * 32;
      for (const xMm of [5, 235]) {
        dummy.position.set(toWorldX(xMm), toWorldY(109), toWorldZ(yMm));
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        bolts.setMatrixAt(idx++, dummy.matrix);
      }
    }
    for (let i = 0; i < 8; i++) {
      const xMm = 20 + i * 28;
      dummy.position.set(toWorldX(xMm), toWorldY(113), toWorldZ(255));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      bolts.setMatrixAt(idx++, dummy.matrix);
    }
    bolts.instanceMatrix.needsUpdate = true;
    bolts.computeBoundingSphere();
    c01.add(bolts);
  }
  tagModule(c01, "c01_chassis");
  root.add(c01);
  moduleGroups.set("c01_chassis", c01);

  // ============================================================================
  // C02 — CỤM LÁI M1/M2 & BÁNH Ø65 NGOÀI KHUNG (Tâm X=-13 / 253 -> rộng 292 mm)
  // ============================================================================
  const c02 = new THREE.Group();
  const wheels: THREE.Group[] = [];
  {
    const wheelAxisY = 128; // Near center of mass for crisp differential turning
    const wheelAxisZ = SPEC_C.wheelDiameter / 2; // 32.5 mm -> bottom sits flush on Z=0!

    for (const isLeft of [true, false]) {
      const sign = isLeft ? -1 : 1;
      const wheelX = isLeft ? SPEC_C.wheelCenterXLeft : SPEC_C.wheelCenterXRight;

      const wheel = createWheelGroup(mats);
      wheel.position.set(toWorldX(wheelX), toWorldY(wheelAxisZ), toWorldZ(wheelAxisY));
      c02.add(wheel);
      wheels.push(wheel);

      // TT 1:48 Gearmotor mounted inboard in lower side pocket
      const tt = createTTMotorGroup(mats);
      tt.position.set(
        toWorldX(isLeft ? 24 : 216),
        toWorldY(wheelAxisZ),
        toWorldZ(wheelAxisY + 14)
      );
      c02.add(tt);

      // PETG motor clamp bracket
      const clamp = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(28 * MM, 26 * MM, 28 * MM)),
        mats.petgNavy
      );
      clamp.position.set(
        toWorldX(isLeft ? 24 : 216),
        toWorldY(wheelAxisZ + 6),
        toWorldZ(wheelAxisY + 6)
      );
      c02.add(clamp);

      // Axle extension coupler connecting TT shaft to external wheel
      const axle = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(3.2 * MM, 3.2 * MM, 34 * MM, 12)),
        mats.metalSteel
      );
      axle.rotation.z = Math.PI / 2;
      axle.position.set(
        toWorldX(isLeft ? 2 : 238),
        toWorldY(wheelAxisZ),
        toWorldZ(wheelAxisY)
      );
      c02.add(axle);

      // Rear low-friction omni/caster support ball at Y=236 so chassis sits level at Z=46
      const casterHousing = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(11 * MM, 13 * MM, 28 * MM, 16)),
        mats.petgSlate
      );
      casterHousing.position.set(
        toWorldX(isLeft ? 32 : 208),
        toWorldY(30),
        toWorldZ(236)
      );
      c02.add(casterHousing);

      const casterBall = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(12 * MM, 18, 14)),
        mats.metalSteel
      );
      casterBall.position.set(
        toWorldX(isLeft ? 32 : 208),
        toWorldY(12),
        toWorldZ(236)
      );
      c02.add(casterBall);

      // Subtle axle collar spacer
      const spacer = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(7 * MM, 7 * MM, 6 * MM, 16)),
        mats.metalBrass
      );
      spacer.rotation.z = Math.PI / 2;
      spacer.position.set(
        toWorldX(isLeft ? -1 + sign * 2 : 241 + sign * 2),
        toWorldY(wheelAxisZ),
        toWorldZ(wheelAxisY)
      );
      c02.add(spacer);
    }
  }
  tagModule(c02, "c02_drivetrain");
  root.add(c02);
  moduleGroups.set("c02_drivetrain", c02);

  // ============================================================================
  // C03 — CON LĂN HÚT GẦM M3 (Ø44 × 196 mm, X 22..218, trục Y=15, Z=46)
  // ============================================================================
  const c03 = new THREE.Group();
  const intakeRollerMesh = new THREE.Group();
  {
    intakeRollerMesh.position.set(
      toWorldX(120),
      toWorldY(SPEC_C.rollerZ),
      toWorldZ(SPEC_C.rollerY)
    );

    const core = new THREE.Mesh(
      trackGeo(
        new THREE.CylinderGeometry(
          (SPEC_C.rollerDiameter / 2 - 2) * MM,
          (SPEC_C.rollerDiameter / 2 - 2) * MM,
          SPEC_C.rollerLength * MM,
          28
        )
      ),
      mats.intakeRoller
    );
    core.rotation.z = Math.PI / 2;
    intakeRollerMesh.add(core);

    // 8 radial silicone grip paddles sweeping Ø44 mm
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const fin = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry((SPEC_C.rollerLength - 8) * MM, 3.5 * MM, 6 * MM)),
        mats.petgTeal
      );
      fin.position.set(
        0,
        Math.cos(a) * (SPEC_C.rollerDiameter / 2 - 1) * MM,
        Math.sin(a) * (SPEC_C.rollerDiameter / 2 - 1) * MM
      );
      fin.rotation.x = a;
      intakeRollerMesh.add(fin);
    }

    // Steel shaft Ø6 mm running through roller
    const shaft = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(3 * MM, 3 * MM, 224 * MM, 12)),
      mats.metalSteel
    );
    shaft.rotation.z = Math.PI / 2;
    intakeRollerMesh.add(shaft);

    c03.add(intakeRollerMesh);

    // Left & Right PETG bearing blocks at X=18 and X=222
    for (const bx of [16, 224]) {
      const block = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(12 * MM, 28 * MM, 28 * MM)),
        mats.petgCobalt
      );
      block.position.set(toWorldX(bx), toWorldY(SPEC_C.rollerZ), toWorldZ(SPEC_C.rollerY));
      c03.add(block);
    }

    // M3 TT 1:48 Drive Motor tucked above left intake corner driving roller via pulley
    const m3Motor = createTTMotorGroup(mats);
    m3Motor.position.set(toWorldX(32), toWorldY(76), toWorldZ(42));
    c03.add(m3Motor);

    // Drive belt loop connecting M3 to roller shaft
    const beltStrap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(6 * MM, 38 * MM, 14 * MM)),
      mats.rubberBlack
    );
    beltStrap.position.set(toWorldX(19), toWorldY(62), toWorldZ(21));
    beltStrap.rotation.x = 0.42;
    c03.add(beltStrap);
  }
  tagModule(c03, "c03_intake_roller");
  root.add(c03);
  moduleGroups.set("c03_intake_roller", c03);

  // ============================================================================
  // C04 — DỐC CẤP BÓNG 30° (Y 25..130, Z 0->60, rộng 44) & CẢM BIẾN TCS3200
  // ============================================================================
  const c04 = new THREE.Group();
  let sensorLedMesh: THREE.Mesh;
  {
    const dy = SPEC_C.rampYEnd - SPEC_C.rampYStart; // 105 mm
    const dz = SPEC_C.rampZEnd - SPEC_C.rampZStart; // 60 mm
    const rampLen = Math.hypot(dy, dz); // ~120.9 mm
    const rampAngle = Math.atan2(dz, dy); // ~29.74°

    const midY = (SPEC_C.rampYStart + SPEC_C.rampYEnd) / 2;
    const midZ = (SPEC_C.rampZStart + SPEC_C.rampZEnd) / 2;

    const rampGroup = new THREE.Group();
    rampGroup.position.set(toWorldX(SPEC_C.lane1CenterX), toWorldY(midZ), toWorldZ(midY));
    rampGroup.rotation.x = -rampAngle; // Rises from front (-Z) to rear (+Z)

    // Sloped Mica 5 mm floor bed (44 mm wide + 2x5 mm walls)
    const bed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(54 * MM, 5 * MM, rampLen * MM)),
      mats.micaTintBlue
    );
    bed.position.y = -2.5 * MM;
    rampGroup.add(bed);

    // Side guide walls keeping single-file 44 mm channel
    for (const sx of [-24.5, 24.5]) {
      const wall = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(5 * MM, 38 * MM, rampLen * MM)),
        mats.micaClear
      );
      wall.position.set(sx * MM, 18 * MM, 0);
      rampGroup.add(wall);
    }

    // Center funnel guide wings at intake mouth (Y=25..55) guiding 200 mm mouth -> 44 mm channel
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(5 * MM, 34 * MM, 76 * MM)),
        mats.petgOrange
      );
      wing.position.set(
        toWorldX(SPEC_C.lane1CenterX + side * 52),
        toWorldY(26),
        toWorldZ(34)
      );
      wing.rotation.y = side * 0.72;
      c04.add(wing);
    }

    c04.add(rampGroup);

    // TCS3200 (GY-31) Color Sensor Module + Light-Shield Hood at entrance (15 ±2 mm from ball)
    const hood = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(56 * MM, 32 * MM, 38 * MM)),
      mats.sensorHood
    );
    hood.position.set(toWorldX(SPEC_C.lane1CenterX), toWorldY(86), toWorldZ(66));
    c04.add(hood);

    const tcsBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(31 * MM, 4 * MM, 31 * MM)),
      mats.petgCobalt
    );
    tcsBoard.position.set(toWorldX(SPEC_C.lane1CenterX), toWorldY(73), toWorldZ(66));
    c04.add(tcsBoard);

    // 4 White SMD LEDs + optical lens ring on underside of TCS3200
    sensorLedMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(8 * MM, 8 * MM, 3 * MM, 16)),
      mats.sensorLed
    );
    sensorLedMesh.position.set(toWorldX(SPEC_C.lane1CenterX), toWorldY(69), toWorldZ(66));
    c04.add(sensorLedMesh);
  }
  tagModule(c04, "c04_ramp_sensor");
  root.add(c04);
  moduleGroups.set("c04_ramp_sensor", c04);

  // ============================================================================
  // C05 — BĂNG TẢI RACETRACK Z=60 (Làn 1 X=120 -> Cua U -> Làn 2 X=170) + M4
  // ============================================================================
  const c05 = new THREE.Group();
  const drivePulleys: THREE.Mesh[] = [];
  {
    const deckY = toWorldY(SPEC_C.beltZ);

    // Lane 1 moving conveyor belt (X 98..142 -> width 44, Y 130..230 -> length 100)
    const lane1Belt = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(44 * MM, 4 * MM, 102 * MM)),
      mats.conveyorBelt
    );
    lane1Belt.position.set(toWorldX(120), deckY - 2 * MM, toWorldZ(180));
    c05.add(lane1Belt);

    // Lane 2 moving conveyor belt (X 148..192 -> width 44, Y 60..230 -> length 170)
    const lane2Belt = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(44 * MM, 4 * MM, 172 * MM)),
      mats.conveyorBelt
    );
    lane2Belt.position.set(toWorldX(170), deckY - 2 * MM, toWorldZ(145));
    c05.add(lane2Belt);

    // U-Turn curved floor & outer guide wall (Y≈230, connecting X=120 to X=170, wall height 48 mm >= 45 mm!)
    const uShape = new THREE.Shape();
    // Outer radius 48 mm, inner radius 4 mm around center (X=145, Y=230)
    uShape.absarc(0, 0, 48 * MM, 0, Math.PI, false);
    uShape.lineTo(-4 * MM, 0);
    uShape.absarc(0, 0, 4 * MM, Math.PI, 0, true);
    uShape.closePath();

    const uFloorGeo = trackGeo(
      new THREE.ExtrudeGeometry(uShape, { depth: 5 * MM, bevelEnabled: false })
    );
    uFloorGeo.rotateX(Math.PI / 2);
    const uFloor = new THREE.Mesh(uFloorGeo, mats.petgSlate);
    uFloor.position.set(toWorldX(145), deckY, toWorldZ(230));
    c05.add(uFloor);

    // Curved U-turn outer retaining wall (height 48 mm >= 45 mm prevents ball pop-out!)
    const uWallShape = new THREE.Shape();
    uWallShape.absarc(0, 0, 52 * MM, 0, Math.PI, false);
    uWallShape.lineTo(-47 * MM, 0);
    uWallShape.absarc(0, 0, 47 * MM, Math.PI, 0, true);
    uWallShape.closePath();
    const uWallGeo = trackGeo(
      new THREE.ExtrudeGeometry(uWallShape, { depth: 48 * MM, bevelEnabled: false })
    );
    uWallGeo.rotateX(-Math.PI / 2);
    const uWall = new THREE.Mesh(uWallGeo, mats.micaTintBlue);
    uWall.position.set(toWorldX(145), deckY, toWorldZ(230));
    c05.add(uWall);

    // Center divider spine between Lane 1 (X=98..142) and Lane 2 (X=148..192) -> X=145, thickness 6 mm
    const centerDivider = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(6 * MM, 46 * MM, 102 * MM)),
      mats.petgNavy
    );
    centerDivider.position.set(toWorldX(145), deckY + 23 * MM, toWorldZ(180));
    c05.add(centerDivider);

    // Outer Mica 5 mm guide rails along Lane 1 left (X=95.5) and Lane 2 right (X=194.5) & Lane 2 left (X=145.5)
    const l1LeftRail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5 * MM, 46 * MM, 102 * MM)),
      mats.micaClear
    );
    l1LeftRail.position.set(toWorldX(95.5), deckY + 23 * MM, toWorldZ(180));
    c05.add(l1LeftRail);

    const l2RightRail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5 * MM, 46 * MM, 172 * MM)),
      mats.micaClear
    );
    l2RightRail.position.set(toWorldX(194.5), deckY + 23 * MM, toWorldZ(145));
    c05.add(l2RightRail);

    const l2LeftRailFront = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5 * MM, 46 * MM, 70 * MM)),
      mats.micaClear
    );
    l2LeftRailFront.position.set(toWorldX(145.5), deckY + 23 * MM, toWorldZ(95));
    c05.add(l2LeftRailFront);

    // Clear Mica 5 mm top inspection lid over Lane 1 & rear Lane 2 (open above pickup station Y=60!)
    const topLid = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(102 * MM, 4 * MM, 138 * MM)),
      mats.micaClear
    );
    topLid.position.set(toWorldX(145), deckY + 48 * MM, toWorldZ(162));
    topLid.renderOrder = 3;
    c05.add(topLid);

    // Drive pulleys Ø20 mm + M4 TT 1:48 motor
    for (const [px, py] of [
      [120, 132],
      [120, 228],
      [170, 228],
      [170, 66],
    ]) {
      const pulley = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(10 * MM, 10 * MM, 42 * MM, 18)),
        mats.petgOrange
      );
      pulley.rotation.z = Math.PI / 2;
      pulley.position.set(toWorldX(px), deckY - 10 * MM, toWorldZ(py));
      c05.add(pulley);
      drivePulleys.push(pulley);
    }

    const m4Motor = createTTMotorGroup(mats);
    m4Motor.position.set(toWorldX(214), toWorldY(68), toWorldZ(194));
    c05.add(m4Motor);
  }
  tagModule(c05, "c05_racetrack_belt");
  root.add(c05);
  moduleGroups.set("c05_racetrack_belt", c05);

  // ============================================================================
  // C06 — TRẠM CHỜ (X=170, Y=60, tâm bóng Z=80) & NGÓN CHẶN S4 (SG90)
  // ============================================================================
  const c06 = new THREE.Group();
  const gatePivot = new THREE.Group();
  {
    // Cradle pocket at (X=170, Y=60)
    const cradleBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(52 * MM, 8 * MM, 48 * MM)),
      mats.petgCobalt
    );
    cradleBase.position.set(toWorldX(SPEC_C.stationX), toWorldY(56), toWorldZ(SPEC_C.stationY));
    c06.add(cradleBase);

    // Front V-stop lip holding ball centered at Y=60
    const frontStop = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(52 * MM, 30 * MM, 6 * MM)),
      mats.petgOrange
    );
    frontStop.position.set(
      toWorldX(SPEC_C.stationX),
      toWorldY(75),
      toWorldZ(SPEC_C.stationY - 23)
    );
    c06.add(frontStop);

    // SG90 Servo S4 mounted right beside pickup entrance (X=206, Y=86, Z=82)
    const s4Servo = createServoGroup(mats, "SG90");
    s4Servo.position.set(toWorldX(208), toWorldY(86), toWorldZ(86));
    c06.add(s4Servo);

    // Pivoting gate finger blocking/releasing next ball at Y=86
    gatePivot.position.set(toWorldX(200), toWorldY(92), toWorldZ(86));
    const gateArm = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(44 * MM, 6 * MM, 8 * MM)),
      mats.petgOrange
    );
    gateArm.position.set(-22 * MM, 0, 0);
    gatePivot.add(gateArm);

    const gateTip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(8 * MM, 22 * MM, 8 * MM)),
      mats.petgOrange
    );
    gateTip.position.set(-34 * MM, -10 * MM, 0);
    gatePivot.add(gateTip);
    c06.add(gatePivot);
  }
  tagModule(c06, "c06_waiting_station");
  root.add(c06);
  moduleGroups.set("c06_waiting_station", c06);

  // ============================================================================
  // C07 — THÁP TRỤ SAU & ĐẾ NÂNG TAY (Đế tay X=170, Y=235, Z=210)
  // ============================================================================
  const c07 = new THREE.Group();
  {
    // Twin vertical Formex 10 mm towers straddling X=170 (at X=134 and X=206) so the arm fits cleanly between!
    // Bottom clears the racetrack & U-turn cleanly, anchored onto rear chassis walls (Y=205..255)
    for (const tx of [136, 204]) {
      const post = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(10 * MM, 182 * MM, 54 * MM)),
        mats.formexWhite
      );
      post.position.set(toWorldX(tx), toWorldY(147), toWorldZ(234));
      c07.add(post);

      // Diagonal Mica 5 mm stiffening gusset brace
      const brace = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(5 * MM, 130 * MM, 20 * MM)),
        mats.micaTintBlue
      );
      brace.position.set(toWorldX(tx + (tx < 170 ? -7 : 7)), toWorldY(120), toWorldZ(200));
      brace.rotation.x = 0.42;
      c07.add(brace);

      // Top PETG bearing pillow block at (Y=235, Z=210)
      const pillow = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(14 * MM, 36 * MM, 36 * MM)),
        mats.petgNavy
      );
      pillow.position.set(toWorldX(tx), toWorldY(SPEC_C.armPivotZ), toWorldZ(SPEC_C.armPivotY));
      c07.add(pillow);
    }

    // Rear cross-bridge stiffener tying left & right tower posts together above U-turn (Z=140..175)
    const crossBridge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(78 * MM, 34 * MM, 10 * MM)),
      mats.formexWhite
    );
    crossBridge.position.set(toWorldX(170), toWorldY(156), toWorldZ(254));
    c07.add(crossBridge);

    // Top stability arch cap at Z=236
    const topCap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(78 * MM, 10 * MM, 32 * MM)),
      mats.petgNavy
    );
    topCap.position.set(toWorldX(170), toWorldY(242), toWorldZ(235));
    c07.add(topCap);
  }
  tagModule(c07, "c07_rear_tower");
  root.add(c07);
  moduleGroups.set("c07_rear_tower", c07);

  // ============================================================================
  // C08 — KHỚP NGHIÊNG S2 + HỘP GIẢM TỐC 4:1 (MG996R tại X=170, Y=235, Z=210)
  // ============================================================================
  const c08 = new THREE.Group();
  {
    const px = toWorldX(SPEC_C.armPivotX);
    const py = toWorldY(SPEC_C.armPivotZ);
    const pz = toWorldZ(SPEC_C.armPivotY);

    // Main Ø6 mm hardened steel pivot shaft spanning the tower yoke
    const pivotShaft = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(3.5 * MM, 3.5 * MM, 94 * MM, 16)),
      mats.metalSteel
    );
    pivotShaft.rotation.z = Math.PI / 2;
    pivotShaft.position.set(px, py, pz);
    c08.add(pivotShaft);

    // Driven 4:1 spur gear (Z48, pitch radius ~26 mm) on right side of pivot
    const drivenGearGeo = trackGeo(createSpurGearGeometry(36, 26 * MM, 8 * MM, 4 * MM));
    drivenGearGeo.rotateY(Math.PI / 2);
    const drivenGear = new THREE.Mesh(drivenGearGeo, mats.petgOrange);
    drivenGear.position.set(toWorldX(216), py, pz);
    c08.add(drivenGear);

    // Driving pinion gear (Z12, pitch radius ~8.5 mm) meshing directly below/behind
    const pinionGeo = trackGeo(createSpurGearGeometry(12, 9 * MM, 8 * MM, 3 * MM));
    pinionGeo.rotateY(Math.PI / 2);
    const pinion = new THREE.Mesh(pinionGeo, mats.metalBrass);
    pinion.position.set(toWorldX(216), py - 35 * MM, pz);
    c08.add(pinion);

    // S2 MG996R Servo driving the 4:1 pinion
    const s2Servo = createServoGroup(mats, "MG996R");
    s2Servo.rotation.z = -Math.PI / 2;
    s2Servo.position.set(toWorldX(194), py - 35 * MM, pz + 6 * MM);
    c08.add(s2Servo);

    // Gearbox protective cover plate
    const cover = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5 * MM, 74 * MM, 56 * MM)),
      mats.micaTintBlue
    );
    cover.position.set(toWorldX(224), py - 16 * MM, pz);
    c08.add(cover);
  }
  tagModule(c08, "c08_tilt_gearbox_s2");
  root.add(c08);
  moduleGroups.set("c08_tilt_gearbox_s2", c08);

  // ============================================================================
  // KINEMATIC TELESCOPIC ARM PIVOT GROUP AT (X=170, Y=235, Z=210)
  // Contains C09 (Stage 1 + S1), C10 (Stage 2), C11 (Stage 3), C12 (Gripper S3), C13 (Flag)
  // ============================================================================
  const armPivotGroup = new THREE.Group();
  armPivotGroup.position.set(
    toWorldX(SPEC_C.armPivotX),
    toWorldY(SPEC_C.armPivotZ),
    toWorldZ(SPEC_C.armPivotY)
  );
  root.add(armPivotGroup);

  // --- C09: Tay thò thụt Đoạn 1 (180 mm box section + S1 MG996R + pinion r=10) ---
  const c09 = new THREE.Group();
  {
    const tube1 = createHollowBoxTube(180, 42, 36, 3.2, mats.petgNavy, mats.petgCobalt);
    c09.add(tube1);

    // Pivot hub collar anchored at z = 0
    const pivotHub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(16 * MM, 16 * MM, 54 * MM, 20)),
      mats.petgCobalt
    );
    pivotHub.rotation.z = Math.PI / 2;
    c09.add(pivotHub);

    // S1 MG996R Servo mounted atop Stage 1 rear driving rack & pinion (r=10 mm)
    const s1Servo = createServoGroup(mats, "MG996R");
    s1Servo.rotation.z = Math.PI / 2;
    s1Servo.position.set(-22 * MM, 26 * MM, -42 * MM);
    c09.add(s1Servo);

    const s1PinionGeo = trackGeo(createSpurGearGeometry(14, 10 * MM, 8 * MM, 3 * MM));
    s1PinionGeo.rotateY(Math.PI / 2);
    const s1Pinion = new THREE.Mesh(s1PinionGeo, mats.metalBrass);
    s1Pinion.position.set(0, 22 * MM, -52 * MM);
    c09.add(s1Pinion);

    // Side weight-relief aesthetic ribs
    for (let i = 0; i < 4; i++) {
      const rib = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(44 * MM, 4 * MM, 8 * MM)),
        mats.petgSlate
      );
      rib.position.set(0, 0, (-28 - i * 38) * MM);
      c09.add(rib);
    }
  }
  tagModule(c09, "c09_arm_stage1");
  armPivotGroup.add(c09);
  moduleGroups.set("c09_arm_stage1", c09);

  // --- C10: Tay thò thụt Đoạn 2 (180 mm middle box section + rack + 2:1 sync pulleys) ---
  const c10 = new THREE.Group();
  {
    const tube2 = createHollowBoxTube(180, 32, 26, 2.6, mats.petgCobalt, mats.petgOrange);
    c10.add(tube2);

    // Top gear rack teeth bar meshing with S1 pinion
    const rackBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(8 * MM, 5 * MM, 155 * MM)),
      mats.petgOrange
    );
    rackBase.position.set(0, 15 * MM, -90 * MM);
    c10.add(rackBase);

    // 2:1 synchronization cable pulleys at front & rear of Stage 2
    for (const pz of [-12, -168]) {
      const syncPulley = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(6 * MM, 6 * MM, 5 * MM, 16)),
        mats.metalBrass
      );
      syncPulley.rotation.z = Math.PI / 2;
      syncPulley.position.set(19 * MM, 0, pz * MM);
      c10.add(syncPulley);
    }

    // 2:1 tension cable line along right flank
    const cable = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1 * MM, 1 * MM, 156 * MM, 8)),
      mats.cableRope
    );
    cable.rotation.x = Math.PI / 2;
    cable.position.set(19 * MM, 5 * MM, -90 * MM);
    c10.add(cable);
  }
  tagModule(c10, "c10_arm_stage2");
  armPivotGroup.add(c10);
  moduleGroups.set("c10_arm_stage2", c10);

  // --- C11: Tay thò thụt Đoạn 3 (180 mm inner box section + 25 mm drop wrist bracket) ---
  const c11 = new THREE.Group();
  {
    const tube3 = createHollowBoxTube(180, 22, 18, 2.2, mats.formexWhite, mats.petgTeal);
    c11.add(tube3);

    // Wrist drop bracket lowering ball center 25 mm below boom axis (§C.3!)
    const dropNeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(26 * MM, 32 * MM, 14 * MM)),
      mats.petgNavy
    );
    dropNeck.position.set(0, -14 * MM, -176 * MM);
    c11.add(dropNeck);

    // Horizontal gripper mounting flange at z = -182 mm, y = -25 mm
    const mountPlate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(46 * MM, 6 * MM, 28 * MM)),
      mats.petgCobalt
    );
    mountPlate.position.set(0, -25 * MM, -184 * MM);
    c11.add(mountPlate);
  }
  tagModule(c11, "c11_arm_stage3");
  armPivotGroup.add(c11);
  moduleGroups.set("c11_arm_stage3", c11);

  // --- C12: Kẹp 2 ngón rãnh V kép S3 (SG90, Ø40 bóng / Ø10 cột cờ) ---
  const c12 = new THREE.Group();
  c12.position.set(0, -SPEC_C.gripperBallDropZ * MM, -SPEC_C.armStowedLength * MM);
  const jawLeft = new THREE.Group();
  const jawRight = new THREE.Group();
  let gripperBallMesh: THREE.Mesh;
  {
    // S3 SG90 direct-drive servo mounted on gripper housing
    const s3Servo = createServoGroup(mats, "SG90");
    s3Servo.position.set(0, 14 * MM, 4 * MM);
    c12.add(s3Servo);

    // Gripper base yoke
    const yoke = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(52 * MM, 10 * MM, 24 * MM)),
      mats.petgNavy
    );
    yoke.position.set(0, 2 * MM, -4 * MM);
    c12.add(yoke);

    // Sculpted curved jaw with DUAL V-grooves:
    // Upper precision V-notch for Ø10 flag pole + lower curved V-cup cradling Ø40 ping-pong ball!
    const buildJaw = (side: -1 | 1): THREE.Group => {
      const j = new THREE.Group();
      j.position.set(side * 16 * MM, 0, -10 * MM);

      // Meshing sync gear at jaw root
      const jGearGeo = trackGeo(createSpurGearGeometry(12, 8 * MM, 5 * MM, 2.5 * MM));
      jGearGeo.rotateX(Math.PI / 2);
      const jGear = new THREE.Mesh(jGearGeo, mats.metalBrass);
      j.add(jGear);

      // Main jaw finger extending forward (-Z)
      const fingerBase = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(7 * MM, 24 * MM, 36 * MM)),
        mats.petgOrange
      );
      fingerBase.position.set(side * 8 * MM, -4 * MM, -20 * MM);
      fingerBase.rotation.y = -side * 0.24;
      j.add(fingerBase);

      // Lower Ø40 ball-hugging curved V-pad
      const ballPad = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(6 * MM, 16 * MM, 24 * MM)),
        mats.rubberBlack
      );
      ballPad.position.set(side * 4 * MM, -8 * MM, -38 * MM);
      ballPad.rotation.y = side * 0.35;
      j.add(ballPad);

      // Upper Ø10 flag-pole V-notch pad
      const flagPad = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(6 * MM, 14 * MM, 12 * MM)),
        mats.petgTeal
      );
      flagPad.position.set(side * 2 * MM, 8 * MM, -32 * MM);
      flagPad.rotation.y = side * 0.45;
      j.add(flagPad);

      return j;
    };

    const jl = buildJaw(-1);
    const jr = buildJaw(1);
    jawLeft.add(jl);
    jawRight.add(jr);
    c12.add(jawLeft);
    c12.add(jawRight);

    // Held ball inside gripper (toggled based on pose/simulation)
    gripperBallMesh = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(20 * MM, 24, 18)),
      mats.ballGreen
    );
    gripperBallMesh.position.set(0, -6 * MM, -34 * MM);
    gripperBallMesh.visible = false;
    c12.add(gripperBallMesh);
  }
  tagModule(c12, "c12_gripper_s3");
  armPivotGroup.add(c12);
  moduleGroups.set("c12_gripper_s3", c12);

  // --- C13: Cụm Cờ thi đấu (Cột Ø10×140, Đế Ø30, Lá cờ FANROC) ---
  const createFlagVisual = (): THREE.Group => {
    const fg = new THREE.Group();
    // Weighted circular base Ø30×12 mm
    const base = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(15 * MM, 15 * MM, 12 * MM, 20)),
      mats.petgNavy
    );
    base.position.y = 6 * MM;
    fg.add(base);

    // Flag pole Ø10×140 mm
    const pole = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(5 * MM, 5 * MM, 140 * MM, 16)),
      mats.flagPole
    );
    pole.position.y = 76 * MM;
    fg.add(pole);

    // Top finial ball
    const finial = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(7 * MM, 14, 12)),
      mats.metalBrass
    );
    finial.position.y = 148 * MM;
    fg.add(finial);

    // FANROC banner cloth (72 × 46 mm)
    const cloth = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(72 * MM, 46 * MM)),
      mats.flagCloth
    );
    cloth.position.set(38 * MM, 118 * MM, 0);
    fg.add(cloth);
    return fg;
  };

  const c13 = createFlagVisual();
  // Held upright inside S3's Ø10 V-groove at gripper tip
  c13.position.set(0, -SPEC_C.gripperBallDropZ * MM - 55 * MM, -SPEC_C.armStowedLength * MM - 32 * MM);
  tagModule(c13, "c13_flag_assembly");
  armPivotGroup.add(c13);
  moduleGroups.set("c13_flag_assembly", c13);

  // ============================================================================
  // C14 — MẠCH THINGBOT, PIN 2S 18650 & KHAY RÃNH TRƯỢT ±15 mm (V-1)
  // Placed on Left-Rear deck (X 14..96, Y 135..245) to counterbalance right arm!
  // ============================================================================
  const c14 = new THREE.Group();
  {
    // Slotted Mica 5 mm electronics tray with visible ±15 mm adjustment slots (V-1!)
    const tray = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(82 * MM, 5 * MM, 110 * MM)),
      mats.micaTintBlue
    );
    tray.position.set(toWorldX(54), toWorldY(112), toWorldZ(190));
    c14.add(tray);

    // 4 visible brass standoffs on ±15 mm sliding slots
    for (const [sx, sy] of [
      [24, 150],
      [84, 150],
      [24, 230],
      [84, 230],
    ]) {
      const slot = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(4 * MM, 6 * MM, 30 * MM)),
        mats.sensorHood
      );
      slot.position.set(toWorldX(sx), toWorldY(112.5), toWorldZ(sy));
      c14.add(slot);

      const standoff = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(3.2 * MM, 3.2 * MM, 14 * MM, 10)),
        mats.metalBrass
      );
      standoff.position.set(toWorldX(sx), toWorldY(120), toWorldZ(sy));
      c14.add(standoff);
    }

    // ThingBot Core ESP32-C3 + Shield PCB
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(74 * MM, 4 * MM, 94 * MM)),
      mats.pcbBoard
    );
    pcb.position.set(toWorldX(54), toWorldY(128), toWorldZ(190));
    c14.add(pcb);

    // Shield pin headers (M1-M4 & S1-S5)
    const headerM = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(58 * MM, 10 * MM, 8 * MM)),
      mats.servoBlack
    );
    headerM.position.set(toWorldX(54), toWorldY(134), toWorldZ(150));
    c14.add(headerM);

    const headerS = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(58 * MM, 10 * MM, 8 * MM)),
      mats.servoBlack
    );
    headerS.position.set(toWorldX(54), toWorldY(134), toWorldZ(230));
    c14.add(headerS);

    // Piezo Buzzer (Cam 1 bíp / Xanh 2 bíp / Lỗi dài)
    const buzzer = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(6 * MM, 6 * MM, 10 * MM, 16)),
      mats.servoBlack
    );
    buzzer.position.set(toWorldX(80), toWorldY(135), toWorldZ(190));
    c14.add(buzzer);

    // 2× 18650 Li-ion 2S 7.4V Battery Pack seated LOW (Z=56..82) under tray for low CoG!
    const batHolder = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(44 * MM, 22 * MM, 76 * MM)),
      mats.servoBlack
    );
    batHolder.position.set(toWorldX(52), toWorldY(68), toWorldZ(196));
    c14.add(batHolder);

    for (const bx of [41, 63]) {
      const cell = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(9.2 * MM, 9.2 * MM, 65 * MM, 18)),
        mats.batteryBlue
      );
      cell.rotation.x = Math.PI / 2;
      cell.position.set(toWorldX(bx), toWorldY(71), toWorldZ(196));
      c14.add(cell);
    }

    // 4 Vertical support columns holding the ThingBot tray above the battery bay
    for (const [cx, cy] of [
      [18, 140],
      [88, 140],
      [18, 240],
      [88, 240],
    ]) {
      const col = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(3.5 * MM, 3.5 * MM, 54 * MM, 10)),
        mats.metalSteel
      );
      col.position.set(toWorldX(cx), toWorldY(84), toWorldZ(cy));
      c14.add(col);
    }
  }
  tagModule(c14, "c14_electronics");
  root.add(c14);
  moduleGroups.set("c14_electronics", c14);

  // ============================================================================
  // LIVE QUEUE BALLS (8 balls: 5 orange + 3 green flowing through intake -> racetrack -> station)
  // ============================================================================
  const queueColors: Array<"orange" | "green"> = [
    "green",
    "orange",
    "green",
    "orange",
    "orange",
    "green",
    "orange",
    "orange",
  ];
  const ballGeo = trackGeo(new THREE.SphereGeometry(20 * MM, 22, 16));
  const queueBalls = queueColors.map((color, i) => {
    const mesh = new THREE.Mesh(
      ballGeo,
      color === "orange" ? mats.ballOrange : mats.ballGreen
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    // Space evenly along the racetrack from ramp to station (leaving >=1 gap in U-turn per §C.3)
    const progress = 0.22 + (i / 7) * 0.78;
    sampleBallPathWorld(progress, mesh.position);
    root.add(mesh);
    return { mesh, color, progress };
  });

  // ============================================================================
  // FANROC ARENA TARGET REFERENCE (Mountain R1/R2/R3 + Summit Flag Hole + Khu Chữa Cháy)
  // Positioned right in front of robot (Y < 0, gap=0 at robot front face Y=0)
  // ============================================================================
  const arenaGroup = new THREE.Group();
  arenaGroup.name = "FANROC_ArenaReference";

  const mountainMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.78,
      metalness: 0.08,
      transparent: true,
      opacity: 0.52,
    })
  );
  const grooveMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.45,
      metalness: 0.1,
      transparent: true,
      opacity: 0.78,
    })
  );
  const summitMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.4,
      metalness: 0.15,
      transparent: true,
      opacity: 0.72,
    })
  );

  // Mountain stepped terraces aligned with arm X=170 (spanning X 40..280)
  // Step R1: Y -55..0, Z 0..15 (ball center Y=-13, Z=35)
  const stepR1 = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(220 * MM, 15 * MM, 55 * MM)),
    mountainMat
  );
  stepR1.position.set(toWorldX(170), toWorldY(7.5), toWorldZ(-27.5));
  arenaGroup.add(stepR1);

  const grooveR1 = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(190 * MM, 6 * MM, 44 * MM)),
    grooveMat
  );
  grooveR1.position.set(toWorldX(170), toWorldY(16), toWorldZ(-13));
  arenaGroup.add(grooveR1);

  // Step R2: Y -102..-55, Z 0..95 (ball center Y=-80, Z=115)
  const stepR2 = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(220 * MM, 95 * MM, 47 * MM)),
    mountainMat
  );
  stepR2.position.set(toWorldX(170), toWorldY(47.5), toWorldZ(-78.5));
  arenaGroup.add(stepR2);

  const grooveR2 = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(190 * MM, 6 * MM, 44 * MM)),
    grooveMat
  );
  grooveR2.position.set(toWorldX(170), toWorldY(96), toWorldZ(-80));
  arenaGroup.add(grooveR2);

  // Step R3: Y -140..-102, Z 0..130 (ball center Y=-110, Z=150)
  const stepR3 = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(220 * MM, 130 * MM, 38 * MM)),
    mountainMat
  );
  stepR3.position.set(toWorldX(170), toWorldY(65), toWorldZ(-121));
  arenaGroup.add(stepR3);

  const grooveR3 = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(190 * MM, 6 * MM, 44 * MM)),
    grooveMat
  );
  grooveR3.position.set(toWorldX(170), toWorldY(131), toWorldZ(-110));
  arenaGroup.add(grooveR3);

  // Summit Plateau: Y -240..-140, Z 0..160 + Flag Hole Ø45 at (X=170, Y=-200, Z=160)
  const summitBlock = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(220 * MM, 160 * MM, 100 * MM)),
    mountainMat
  );
  summitBlock.position.set(toWorldX(170), toWorldY(80), toWorldZ(-190));
  arenaGroup.add(summitBlock);

  const holeRing = new THREE.Mesh(
    trackGeo(new THREE.RingGeometry(22.5 * MM, 32 * MM, 28)),
    summitMat
  );
  holeRing.rotation.x = -Math.PI / 2;
  holeRing.position.set(toWorldX(170), toWorldY(161), toWorldZ(SPEC_C.flagHoleNominalY));
  arenaGroup.add(holeRing);

  const holeWell = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(22.5 * MM, 22.5 * MM, 45 * MM, 24, 1, true)),
    summitMat
  );
  holeWell.position.set(toWorldX(170), toWorldY(138), toWorldZ(SPEC_C.flagHoleNominalY));
  arenaGroup.add(holeWell);

  // Khu Chữa Cháy (Fire Zone) on left front floor for orange balls
  const fireZoneBorder = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(160 * MM, 140 * MM)),
    trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    )
  );
  fireZoneBorder.rotation.x = -Math.PI / 2;
  fireZoneBorder.position.set(toWorldX(-35), toWorldY(3), toWorldZ(-70));
  arenaGroup.add(fireZoneBorder);

  // Scored ghost/target balls shown during simulation
  const scoredR1 = new THREE.Mesh(ballGeo, mats.ballGreen);
  scoredR1.position.set(toWorldX(170), toWorldY(35), toWorldZ(-13));
  scoredR1.visible = false;
  arenaGroup.add(scoredR1);

  const scoredR2 = new THREE.Mesh(ballGeo, mats.ballGreen);
  scoredR2.position.set(toWorldX(170), toWorldY(115), toWorldZ(-80));
  scoredR2.visible = false;
  arenaGroup.add(scoredR2);

  const scoredR3 = new THREE.Mesh(ballGeo, mats.ballGreen);
  scoredR3.position.set(toWorldX(170), toWorldY(150), toWorldZ(-110));
  scoredR3.visible = false;
  arenaGroup.add(scoredR3);

  const scoredFire: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const fb = new THREE.Mesh(ballGeo, mats.ballOrange);
    fb.position.set(toWorldX(-65 + i * 44), toWorldY(20), toWorldZ(-60));
    fb.visible = false;
    arenaGroup.add(fb);
    scoredFire.push(fb);
  }

  const plantedFlag = createFlagVisual();
  plantedFlag.position.set(toWorldX(170), toWorldY(118), toWorldZ(SPEC_C.flagHoleNominalY));
  plantedFlag.visible = false;
  arenaGroup.add(plantedFlag);

  root.add(arenaGroup);

  // ============================================================================
  // R01 BOUNDING BOX (Stowed 300×300×850 mm + Extended 500 mm forward envelope)
  // ============================================================================
  const r01BoxGroup = new THREE.Group();
  r01BoxGroup.name = "R01_EnvelopeBox";
  {
    // Stowed 300 × 300 × 850 mm box (using height 480 mm visual cap + 850 marker)
    const stowedGeo = trackGeo(new THREE.BoxGeometry(300 * MM, 460 * MM, 300 * MM));
    const stowedEdges = trackGeo(new THREE.EdgesGeometry(stowedGeo));
    const stowedLine = new THREE.LineSegments(
      stowedEdges,
      trackMat(
        new THREE.LineBasicMaterial({
          color: 0x059669,
          transparent: true,
          opacity: 0.85,
        })
      )
    );
    // Centered on X=120, Y=130 (spanning Y=-20..280, Z=0..460)
    stowedLine.position.set(0, toWorldY(230), toWorldZ(110));
    r01BoxGroup.add(stowedLine);

    // Extended 500 mm single-axis limit box (from rear Y=260 forward to Y=-240!)
    const extGeo = trackGeo(new THREE.BoxGeometry(300 * MM, 460 * MM, 500 * MM));
    const extEdges = trackGeo(new THREE.EdgesGeometry(extGeo));
    const extLine = new THREE.LineSegments(
      extEdges,
      trackMat(
        new THREE.LineDashedMaterial({
          color: 0x0284c7,
          dashSize: 0.12,
          gapSize: 0.08,
          transparent: true,
          opacity: 0.72,
        })
      )
    );
    extLine.computeLineDistances();
    extLine.position.set(0, toWorldY(230), toWorldZ(10));
    r01BoxGroup.add(extLine);
  }
  root.add(r01BoxGroup);

  // ============================================================================
  // DIMENSION CALLOUT LINES (Key frozen dimensions: Width 292, Length 260, Clearance 46, Pivot Z=210)
  // ============================================================================
  const dimensionGroup = new THREE.Group();
  dimensionGroup.name = "CAD_DimensionLines";
  {
    const dimMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.85 })
    );
    const addDimLine = (a: THREE.Vector3, b: THREE.Vector3) => {
      const geo = trackGeo(new THREE.BufferGeometry().setFromPoints([a, b]));
      dimensionGroup.add(new THREE.Line(geo, dimMat));
    };

    // Total wheel width: 292 mm (-26..266)
    addDimLine(
      new THREE.Vector3(toWorldX(-26), 0.04, toWorldZ(285)),
      new THREE.Vector3(toWorldX(266), 0.04, toWorldZ(285))
    );
    // Chassis length: 260 mm (0..260)
    addDimLine(
      new THREE.Vector3(toWorldX(285), 0.04, toWorldZ(0)),
      new THREE.Vector3(toWorldX(285), 0.04, toWorldZ(260))
    );
    // Underbelly clearance: 46 mm (Z 0..46)
    addDimLine(
      new THREE.Vector3(toWorldX(-35), toWorldY(0), toWorldZ(0)),
      new THREE.Vector3(toWorldX(-35), toWorldY(46), toWorldZ(0))
    );
    // Arm pivot height: Z=210 mm
    addDimLine(
      new THREE.Vector3(toWorldX(268), toWorldY(0), toWorldZ(235)),
      new THREE.Vector3(toWorldX(268), toWorldY(210), toWorldZ(235))
    );
  }
  root.add(dimensionGroup);

  // ============================================================================
  // EXPLODED ASSEMBLY GUIDE LINES (Dashed alignment vectors)
  // ============================================================================
  const guideLinesGroup = new THREE.Group();
  guideLinesGroup.name = "CAD_ExplodeGuideLines";
  {
    const guideMat = trackMat(
      new THREE.LineDashedMaterial({
        color: 0x3b82f6,
        dashSize: 0.08,
        gapSize: 0.06,
        transparent: true,
        opacity: 0.55,
      })
    );
    for (const mod of MODEL_C_MODULES) {
      const grp = moduleGroups.get(mod.id);
      if (!grp) continue;
      const start = new THREE.Vector3(0, 1.0, 0);
      const end = start.clone().add(new THREE.Vector3(...mod.explodeOffset));
      const geo = trackGeo(new THREE.BufferGeometry().setFromPoints([start, end]));
      const line = new THREE.Line(geo, guideMat);
      line.computeLineDistances();
      line.userData.moduleId = mod.id;
      guideLinesGroup.add(line);
    }
  }
  root.add(guideLinesGroup);

  return {
    root,
    moduleGroups,
    animated: {
      intakeRollerMesh,
      wheels,
      drivePulleys,
      gatePivot,
      armPivotGroup,
      armStage1Group: c09,
      armStage2Group: c10,
      armStage3Group: c11,
      gripperGroup: c12,
      jawLeft,
      jawRight,
      flagGroup: c13,
      gripperBallMesh,
      sensorLedMesh,
      queueBalls,
      scoredBalls: {
        r1: scoredR1,
        r2: scoredR2,
        r3: scoredR3,
        fire: scoredFire,
      },
      plantedFlag,
    },
    arenaGroup,
    r01BoxGroup,
    dimensionGroup,
    guideLinesGroup,
    dispose: () => {
      for (const g of disposableGeos) g.dispose();
      for (const m of disposableMats) m.dispose();
    },
  };
}
