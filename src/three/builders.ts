import * as THREE from 'three';

export interface AnimatedMaharajRig {
  group: THREE.Group;
  upperBody: THREE.Group;
  dhotiBase: THREE.Mesh;
  seatedBase: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  headGroup: THREE.Group;
  haloMesh: THREE.Mesh;
}

export interface AnimatedSeekerRig {
  group: THREE.Group;
  upperBody: THREE.Group;
  standingLegsGroup: THREE.Group;
  seatedBase: THREE.Group;
  headGroup: THREE.Group;
  leftLeg?: THREE.Mesh;
  rightLeg?: THREE.Mesh;
  haloRing: THREE.Mesh | null;
}

export interface SharedMaterials {
  sandstoneRed: THREE.MeshStandardMaterial;
  sandstoneCream: THREE.MeshStandardMaterial;
  courtyardTile: THREE.MeshStandardMaterial;
  terracottaRoof: THREE.MeshStandardMaterial;
  brassGold: THREE.MeshStandardMaterial;
  darkWood: THREE.MeshStandardMaterial;
  marigold: THREE.MeshStandardMaterial;
  tulsiLeaf: THREE.MeshStandardMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  girCowMat: THREE.MeshStandardMaterial;
  keliKunjSignMat: THREE.MeshStandardMaterial;
  radhaMandirSignMat: THREE.MeshStandardMaterial;
  radhaKrishnaDarshanMat: THREE.MeshStandardMaterial;
  maharajFaceMat: THREE.MeshStandardMaterial;
  darbarBackdropMat: THREE.MeshStandardMaterial;
  darbarCarpetMat: THREE.MeshStandardMaterial;
  asanYellowMat: THREE.MeshStandardMaterial;
}

// World coordinates for Premanand Ji Maharaj's Asan inside Radha Keli Kunj (16 + 1.35, -10)
export const KELI_KUNJ_ASAN_WORLD = {
  x: 17.35,
  y: 0.92,
  z: -10,
  yaw: -Math.PI / 2, // Facing -X toward the courtyard & devotees
};

// World coordinates for Shri Radha Rani Mandir (inside which Maharaj Ji performs continuous Naam Jap)
export const RADHA_MANDIR_WORLD = {
  x: 4,
  z: 15.5,
  enterRadius: 4.9,
};

// Helper to ground every prop/actor cleanly with bottom-center pivot
function addShadowDisc(parent: THREE.Group, mat: THREE.MeshBasicMaterial, radius: number) {
  const disc = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), mat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0.025;
  parent.add(disc);
}

export function createMaharajJiModel(
  mats: SharedMaterials,
  castShadow: boolean
): AnimatedMaharajRig {
  const group = new THREE.Group();
  addShadowDisc(group, mats.contactShadow, 0.75);

  const robeMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15, // Vibrant pitambar yellow like Ekantik Vartalap video
    roughness: 0.74,
    metalness: 0.02,
  });
  const shawlMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b, // Warm golden-saffron folded shawl trim
    roughness: 0.7,
    metalness: 0.03,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xdda077,
    roughness: 0.62,
    metalness: 0.0,
  });
  const hairDarkMat = new THREE.MeshStandardMaterial({
    color: 0x374151, // Dark charcoal grey hair bun (juda)
    roughness: 0.85,
  });
  const beardSilverMat = new THREE.MeshStandardMaterial({
    color: 0xe5e7eb, // Long white-grey beard
    roughness: 0.85,
  });
  const beardDeepMat = new THREE.MeshStandardMaterial({
    color: 0x9ca3af,
    roughness: 0.88,
  });
  const tulsiMalaMat = new THREE.MeshStandardMaterial({
    color: 0x5c3a21,
    roughness: 0.55,
  });

  // Lower Standing Dhoti Skirt / Waist base (hidden when seated cross-legged)
  const dhotiBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.35, 0.76, 16),
    robeMat
  );
  dhotiBase.position.y = 0.56;
  dhotiBase.castShadow = castShadow;
  group.add(dhotiBase);

  // Articulated Standing Legs + Sandals
  const makeLeg = (xOffset: number) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOffset, 0.52, 0);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.46, 10), robeMat);
    shin.position.y = -0.23;
    shin.castShadow = castShadow;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.22), mats.darkWood);
    foot.position.set(0, -0.49, 0.04);
    foot.castShadow = castShadow;
    legPivot.add(shin, foot);
    return legPivot;
  };
  const leftLeg = makeLeg(-0.12);
  const rightLeg = makeLeg(0.12);
  group.add(leftLeg, rightLeg);

  // Cross-legged Seated Padmasana Base (shown when sitting on yellow Asan)
  const seatedBase = new THREE.Group();
  seatedBase.visible = false;
  const lapDhoti = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, 0.28, 16), robeMat);
  lapDhoti.position.y = 0.14;
  lapDhoti.castShadow = castShadow;
  const leftKnee = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.28, 6, 10), robeMat);
  leftKnee.rotation.set(Math.PI / 2, 0, -0.45);
  leftKnee.position.set(-0.24, 0.12, 0.18);
  const rightKnee = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.28, 6, 10), robeMat);
  rightKnee.rotation.set(Math.PI / 2, 0, 0.45);
  rightKnee.position.set(0.24, 0.12, 0.18);
  seatedBase.add(lapDhoti, leftKnee, rightKnee);
  group.add(seatedBase);

  // Upper Body Group (moves down cleanly when seated on Asan)
  const upperBody = new THREE.Group();
  group.add(upperBody);

  // Upper Torso (Yellow Pitambar Kurta & Draped Robe)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.6, 16), robeMat);
  torso.position.y = 1.2;
  torso.castShadow = castShadow;
  upperBody.add(torso);

  // Wide Yellow Draped Pitambar Shoulder Shawl (matching video silhouette)
  const shoulderDrape = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.35, 0.3, 16),
    robeMat
  );
  shoulderDrape.position.y = 1.35;
  shoulderDrape.castShadow = castShadow;
  upperBody.add(shoulderDrape);

  const shawlTrim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.06, 10, 20), shawlMat);
  shawlTrim.position.set(0, 1.33, 0.02);
  shawlTrim.rotation.set(Math.PI / 2.5, 0.3, 0);
  shawlTrim.castShadow = castShadow;
  upperBody.add(shawlTrim);

  // Tulsi Kanthi Mala around neck
  const kanthi = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 8, 18), tulsiMalaMat);
  kanthi.position.set(0, 1.5, 0.02);
  kanthi.rotation.x = Math.PI / 2;
  upperBody.add(kanthi);

  // Articulated Arms + Gomukhi Japa Mala Bag
  const makeArm = (side: -1 | 1) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.31, 1.42, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.068, 0.44, 10), robeMat);
    sleeve.position.y = -0.22;
    sleeve.castShadow = castShadow;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), skinMat);
    hand.position.y = -0.46;
    armPivot.add(sleeve, hand);

    if (side === 1) {
      const gomukhi = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.18, 10), shawlMat);
      gomukhi.position.set(-0.02, -0.49, 0.09);
      gomukhi.rotation.x = Math.PI * 0.72;
      armPivot.add(gomukhi);
    }
    return armPivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  upperBody.add(leftArm, rightArm);

  // Realistic Head matching Premanand Ji Maharaj in the video:
  // Face UV texture (broad yellow chandan, central red tilak, serene eyes, smile),
  // High dark-grey Juda topknot bun, and Long tapered silver-grey chest beard!
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.69, 0);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.105, 0.14, 12), skinMat);
  neck.position.y = -0.11;
  headGroup.add(neck);

  const cranium = new THREE.Mesh(
    new THREE.SphereGeometry(0.172, 24, 20),
    mats.maharajFaceMat
  );
  // Rotate -PI/2 around Y so UV center u=0.5 faces directly +Z forward!
  cranium.rotation.y = -Math.PI / 2;
  cranium.scale.set(1.0, 1.08, 0.96);
  cranium.castShadow = castShadow;
  headGroup.add(cranium);

  // Subtle 3D Nose & Ears over textured face
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.065, 8), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.015, 0.168);
  headGroup.add(nose);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), skinMat);
    ear.scale.set(0.5, 1.1, 0.8);
    ear.position.set(side * 0.16, -0.01, 0);
    headGroup.add(ear);
  });

  // High Signature Topknot (Juda) bun on crown (distinctive silhouette from video)
  const judaBase = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), hairDarkMat);
  judaBase.scale.set(1.0, 1.25, 1.0);
  judaBase.position.set(0, 0.215, -0.02);
  judaBase.castShadow = castShadow;
  const judaTop = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), hairDarkMat);
  judaTop.position.set(0, 0.305, -0.025);
  const judaBand = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.014, 8, 16), hairDarkMat);
  judaBand.rotation.x = Math.PI / 2;
  judaBand.position.set(0, 0.25, -0.02);
  headGroup.add(judaBase, judaTop, judaBand);

  // Long Tapered Silver-Grey Chest Beard (matching video 00:08-00:12)
  const beardUpper = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 12), beardSilverMat);
  beardUpper.scale.set(0.9, 0.9, 0.72);
  beardUpper.position.set(0, -0.11, 0.075);
  const beardMid = new THREE.Mesh(
    new THREE.ConeGeometry(0.095, 0.26, 12),
    beardSilverMat
  );
  beardMid.rotation.x = Math.PI;
  beardMid.position.set(0, -0.25, 0.105);
  const beardTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.052, 0.16, 10),
    beardDeepMat
  );
  beardTip.rotation.x = Math.PI;
  beardTip.position.set(0, -0.39, 0.115);
  headGroup.add(beardUpper, beardMid, beardTip);

  upperBody.add(headGroup);

  // Serene Golden Devotion Aura Ring at feet
  const haloMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.72, 32),
    new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    })
  );
  haloMesh.rotation.x = -Math.PI / 2;
  haloMesh.position.y = 0.035;
  group.add(haloMesh);

  return {
    group,
    upperBody,
    dhotiBase,
    seatedBase,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    headGroup,
    haloMesh,
  };
}

export function createSeekerModel(
  variantIndex: number,
  mats: SharedMaterials,
  castShadow: boolean,
  forceGender?: 'male' | 'female'
): AnimatedSeekerRig {
  const group = new THREE.Group();
  addShadowDisc(group, mats.contactShadow, 0.52);

  const palettes = [
    { top: 0x2563eb, bottom: 0x1e293b, skin: 0xc98a63, hair: 0x1f2937, sari: false },
    { top: 0xb91c1c, bottom: 0x991b1b, skin: 0xd4966f, hair: 0x111827, sari: true },
    { top: 0xe2e8f0, bottom: 0x334155, skin: 0xcd8e67, hair: 0x1e293b, sari: false },
    { top: 0xfef3c7, bottom: 0xfde68a, skin: 0xc5855c, hair: 0x4b5563, sari: false },
    { top: 0xf8fafc, bottom: 0xe2e8f0, skin: 0xd29771, hair: 0xe5e7eb, sari: true },
    { top: 0xfbbf24, bottom: 0xfef3c7, skin: 0xc28158, hair: 0x374151, sari: false },
    { top: 0x0f766e, bottom: 0x1e293b, skin: 0xcb8a62, hair: 0x111827, sari: false },
    { top: 0xd97706, bottom: 0xb45309, skin: 0xd6966b, hair: 0x1f2937, sari: true },
  ];
  const maleIndices = [0, 2, 3, 5, 6];
  const femaleIndices = [1, 4, 7];
  const palIdx =
    forceGender === 'female'
      ? femaleIndices[variantIndex % femaleIndices.length]
      : forceGender === 'male'
        ? maleIndices[variantIndex % maleIndices.length]
        : variantIndex % palettes.length;
  const pal = palettes[palIdx];

  const topMat = new THREE.MeshStandardMaterial({ color: pal.top, roughness: 0.78 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: pal.bottom, roughness: 0.82 });
  const skinMat = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.62 });
  const hairMat = new THREE.MeshStandardMaterial({ color: pal.hair, roughness: 0.85 });

  let leftLeg: THREE.Mesh | undefined;
  let rightLeg: THREE.Mesh | undefined;

  const standingLegsGroup = new THREE.Group();
  if (pal.sari) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.31, 0.88, 14), bottomMat);
    skirt.position.y = 0.44;
    skirt.castShadow = castShadow;
    standingLegsGroup.add(skirt);
  } else {
    [-0.1, 0.1].forEach((lx, i) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.78, 10), bottomMat);
      leg.position.set(lx, 0.42, 0);
      leg.castShadow = castShadow;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.2), mats.darkWood);
      shoe.position.set(lx, 0.03, 0.03);
      standingLegsGroup.add(leg, shoe);
      if (i === 0) leftLeg = leg;
      else rightLeg = leg;
    });
  }
  group.add(standingLegsGroup);

  // Seated Cross-Legged Base (used when devotee is sitting on darbar carpet before standing up to ask)
  const seatedBase = new THREE.Group();
  seatedBase.visible = false;
  const lap = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.34, 0.22, 12), bottomMat);
  lap.position.y = 0.11;
  lap.castShadow = castShadow;
  seatedBase.add(lap);
  group.add(seatedBase);

  const upperBody = new THREE.Group();
  group.add(upperBody);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.56, 14), topMat);
  torso.position.y = 1.08;
  torso.castShadow = castShadow;
  upperBody.add(torso);

  if (pal.sari) {
    const pallu = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 8, 18), topMat);
    pallu.position.set(0, 1.18, 0);
    pallu.rotation.set(Math.PI / 2.5, 0.4, 0);
    upperBody.add(pallu);
  }

  [-1, 1].forEach((side) => {
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.05, 0.32, 8), topMat);
    upper.position.set(side * 0.23, 1.16, 0.08);
    upper.rotation.set(-0.55, 0, side * 0.35);
    upper.castShadow = castShadow;
    upperBody.add(upper);
  });
  const foldedHands = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.08), skinMat);
  foldedHands.position.set(0, 1.12, 0.25);
  upperBody.add(foldedHands);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.52, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), skinMat);
  head.scale.set(0.95, 1.06, 0.98);
  head.castShadow = castShadow;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.156, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat
  );
  hair.position.y = 0.02;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 8), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.01, 0.148);
  // Subtle forehead tilak on devotees
  const tilak = new THREE.Mesh(
    new THREE.BoxGeometry(0.016, 0.05, 0.015),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  tilak.position.set(0, 0.055, 0.146);
  headGroup.add(head, hair, nose, tilak);
  upperBody.add(headGroup);

  const haloRing = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.66, 28),
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    })
  );
  haloRing.rotation.x = -Math.PI / 2;
  haloRing.position.y = 0.035;
  group.add(haloRing);

  return { group, upperBody, standingLegsGroup, seatedBase, headGroup, leftLeg, rightLeg, haloRing };
}

// Seated Devotee Audience Member for Radha Keli Kunj Ekantik Vartalap Darbar
function createSeatedDevotee(
  pal: { top: number; shawl?: number; pagdi?: number; mask?: boolean; skin: number; hair: number },
  castShadow: boolean
): THREE.Group {
  const g = new THREE.Group();
  const topMat = new THREE.MeshStandardMaterial({ color: pal.top, roughness: 0.8 });
  const skinMat = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: pal.hair, roughness: 0.88 });

  // Cross-legged seated base
  const lap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.22, 12), topMat);
  lap.position.y = 0.11;
  lap.castShadow = castShadow;
  g.add(lap);

  // Torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.46, 12), topMat);
  torso.position.y = 0.44;
  torso.castShadow = castShadow;
  g.add(torso);

  if (pal.shawl) {
    const shawl = new THREE.Mesh(
      new THREE.TorusGeometry(0.19, 0.045, 8, 16),
      new THREE.MeshStandardMaterial({ color: pal.shawl, roughness: 0.75 })
    );
    shawl.position.set(0, 0.54, 0);
    shawl.rotation.set(Math.PI / 2.6, 0.3, 0);
    g.add(shawl);
  }

  // Folded Namaste Hands
  const hands = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.07), skinMat);
  hands.position.set(0, 0.48, 0.22);
  g.add(hands);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 12), skinMat);
  head.position.set(0, 0.81, 0);
  head.castShadow = castShadow;
  g.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat
  );
  hair.position.set(0, 0.83, 0);
  g.add(hair);

  if (pal.pagdi) {
    const pagdi = new THREE.Mesh(
      new THREE.TorusGeometry(0.125, 0.048, 8, 16),
      new THREE.MeshStandardMaterial({ color: pal.pagdi, roughness: 0.75 })
    );
    pagdi.rotation.set(Math.PI / 2.1, 0, 0.15);
    pagdi.position.set(0, 0.88, 0);
    g.add(pagdi);
  }

  if (pal.mask) {
    const mask = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.07, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 })
    );
    mask.position.set(0, 0.77, 0.12);
    g.add(mask);
  }

  const tilak = new THREE.Mesh(
    new THREE.BoxGeometry(0.016, 0.045, 0.015),
    new THREE.MeshBasicMaterial({ color: 0xfde047 })
  );
  tilak.position.set(0, 0.86, 0.134);
  g.add(tilak);

  return g;
}

// Standing Monastic Disciple (Chela) in Saffron / Yellow Pitambar beside Asan & Courtyard
function createStandingChela(
  pal: { robe: number; shawl: number; skin: number; hair: number; hasJuda?: boolean },
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const g = new THREE.Group();
  addShadowDisc(g, mats.contactShadow, 0.48);

  const robeMat = new THREE.MeshStandardMaterial({ color: pal.robe, roughness: 0.78 });
  const shawlMat = new THREE.MeshStandardMaterial({ color: pal.shawl, roughness: 0.72 });
  const skinMat = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.64 });
  const hairMat = new THREE.MeshStandardMaterial({ color: pal.hair, roughness: 0.86 });

  // Lower Dhoti Robe
  const dhoti = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.82, 14), robeMat);
  dhoti.position.y = 0.41;
  dhoti.castShadow = castShadow;
  g.add(dhoti);

  // Upper Kurta & Draped Angavastram Shawl
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.56, 14), robeMat);
  torso.position.y = 1.08;
  torso.castShadow = castShadow;
  const shawl = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.052, 8, 18), shawlMat);
  shawl.position.set(0, 1.24, 0.01);
  shawl.rotation.set(Math.PI / 2.5, 0.28, 0);
  g.add(torso, shawl);

  // Tulsi Kanthi Mala
  const kanthi = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.018, 6, 14),
    new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.6 })
  );
  kanthi.position.set(0, 1.37, 0.01);
  kanthi.rotation.x = Math.PI / 2;
  g.add(kanthi);

  // Arms & Folded Reverent Namaste Hands
  [-1, 1].forEach((side) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.34, 8), robeMat);
    sleeve.position.set(side * 0.22, 1.15, 0.08);
    sleeve.rotation.set(-0.6, 0, side * 0.35);
    sleeve.castShadow = castShadow;
    g.add(sleeve);
  });
  const hands = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.08), skinMat);
  hands.position.set(0, 1.14, 0.24);
  g.add(hands);

  // Head + Tilak + Optional Small Sikh/Juda Knot
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.148, 14, 12), skinMat);
  head.position.set(0, 1.52, 0);
  head.castShadow = castShadow;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.153, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    hairMat
  );
  hair.position.set(0, 1.54, 0);
  const tilak = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, 0.06, 0.016),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  tilak.position.set(0, 1.58, 0.144);
  g.add(head, hair, tilak);

  if (pal.hasJuda) {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), hairMat);
    bun.position.set(0, 1.68, -0.02);
    g.add(bun);
  }

  return g;
}

// Radha Keli Kunj — Real 3D Sandstone Home & Ekantik Vartalap Asan Hall of Premanand Ji Maharaj
export function createRadhaKeliKunj(
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const keli = new THREE.Group();
  keli.position.set(16, 0, -10);

  // 1. Raised Sandstone Courtyard Plinth (18m x 16m)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(18, 0.45, 16), mats.sandstoneRed);
  plinth.position.y = 0.225;
  plinth.receiveShadow = true;
  plinth.castShadow = castShadow;
  keli.add(plinth);

  const floorTop = new THREE.Mesh(new THREE.BoxGeometry(17.4, 0.04, 15.4), mats.courtyardTile);
  floorTop.position.y = 0.46;
  floorTop.receiveShadow = true;
  keli.add(floorTop);

  // Yellow Floral Darbar Satsang Carpet stretching across the Veranda & Courtyard in front of Asan
  const darbarCarpet = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.03, 9.4), mats.darbarCarpetMat);
  darbarCarpet.position.set(-1.6, 0.49, 0);
  darbarCarpet.receiveShadow = true;
  keli.add(darbarCarpet);

  // Front Entrance Stairs on West face (-X facing Parikrama)
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.15, 4.4),
      mats.sandstoneCream
    );
    step.position.set(-9.25 - s * 0.45, 0.36 - s * 0.13, 0);
    step.receiveShadow = true;
    keli.add(step);
  }

  // 2. Ornate Entrance Gateway (Torana) at West Entrance (x = -8.6)
  [-2.1, 2.1].forEach((zOff) => {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 4.2, 12),
      mats.sandstoneRed
    );
    pillar.position.set(-8.6, 2.55, zOff);
    pillar.castShadow = castShadow;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.32, 0.85), mats.sandstoneCream);
    cap.position.set(-8.6, 4.65, zOff);
    const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 10), mats.brassGold);
    kalash.position.set(-8.6, 5.1, zOff);
    keli.add(pillar, cap, kalash);
  });

  // Gateway Arch Beam & Carved Signboard "श्री राधा केलि कुंज"
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.9, 5.2), mats.sandstoneRed);
  archBeam.position.set(-8.6, 4.85, 0);
  archBeam.castShadow = castShadow;
  keli.add(archBeam);

  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 3.6), mats.keliKunjSignMat);
  signBoard.position.set(-9.05, 4.85, 0);
  keli.add(signBoard);

  // Marigold Garlands hanging across entrance
  for (let i = -3; i <= 3; i++) {
    const garland = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), mats.marigold);
    garland.position.set(-8.6, 4.2 - Math.cos(i * 0.4) * 0.25, i * 0.52);
    keli.add(garland);
  }

  // 3. Main Bhavan / Maharaj Ji's Residence Hall (East side of courtyard, x = +5.2)
  const mainHall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.6, 13.4), mats.sandstoneCream);
  mainHall.position.set(5.2, 2.75, 0);
  mainHall.castShadow = castShadow;
  mainHall.receiveShadow = true;
  keli.add(mainHall);

  for (let z = -5; z <= 5; z += 2.5) {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 0.45), mats.sandstoneRed);
    pilaster.position.set(1.9, 2.75, z);
    keli.add(pilaster);
  }

  // Veranda Colonnade in front of Main Bhavan (x = -0.2)
  for (let z = -5; z <= 5; z += 2.5) {
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 3.8, 12),
      mats.sandstoneRed
    );
    col.position.set(-0.2, 2.35, z);
    col.castShadow = castShadow;
    keli.add(col);
  }
  const verandaRoof = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.35, 13.6), mats.sandstoneRed);
  verandaRoof.position.set(0.95, 4.35, 0);
  verandaRoof.castShadow = castShadow;
  keli.add(verandaRoof);

  // Main Hall Roof Cornice & Central Chhatri Dome + Brass Kalash
  const roofCornice = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.4, 14.0), mats.sandstoneRed);
  roofCornice.position.set(5.2, 5.15, 0);
  keli.add(roofCornice);

  const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.9, 8), mats.sandstoneCream);
  domeBase.position.set(5.2, 5.8, 0);
  const domeCupola = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mats.sandstoneRed
  );
  domeCupola.position.set(5.2, 6.2, 0);
  domeCupola.castShadow = castShadow;
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.9, 10), mats.brassGold);
  finial.position.set(5.2, 8.5, 0);
  keli.add(domeBase, domeCupola, finial);

  // Side Perimeter Carved Low Walls
  [-7.4, 7.4].forEach((zPos) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1.35, 0.45), mats.sandstoneRed);
    wall.position.set(-3.2, 1.12, zPos);
    wall.castShadow = castShadow;
    wall.receiveShadow = true;
    keli.add(wall);
  });

  // 4. VIDEO-ACCURATE EKANTIK VARTALAP ASAN (Yellow Gaddi + Blue/Gold Carved Backdrop + Mic)
  const asanGroup = new THREE.Group();
  asanGroup.position.set(1.35, 0.48, 0);

  // Ornate Blue & Gold Filigree Carved Backdrop Panel behind Maharaj Ji
  const backdropFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 2.75, 3.1),
    mats.brassGold
  );
  backdropFrame.position.set(0.95, 1.55, 0);
  backdropFrame.castShadow = castShadow;
  const backdropPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 2.55, 2.9),
    mats.darbarBackdropMat
  );
  backdropPanel.position.set(0.9, 1.55, 0);
  asanGroup.add(backdropFrame, backdropPanel);

  // Plush Yellow-Draped Raised Gaddi Platform & Cushioned Seat (y top ~ 0.44 local => 0.92 world)
  const asanSkirt = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.34, 2.45), mats.asanYellowMat);
  asanSkirt.position.set(0, 0.17, 0);
  asanSkirt.castShadow = castShadow;
  const asanCushion = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.16, 2.25), mats.asanYellowMat);
  asanCushion.position.set(0, 0.39, 0);
  asanCushion.receiveShadow = true;
  // Back & side yellow bolsters (masnad)
  const backBolster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1.5, 14),
    mats.asanYellowMat
  );
  backBolster.rotation.x = Math.PI / 2;
  backBolster.position.set(0.56, 0.62, 0);
  const leftBolster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.95, 12),
    mats.asanYellowMat
  );
  leftBolster.rotation.z = Math.PI / 2;
  leftBolster.position.set(0.05, 0.56, -0.88);
  const rightBolster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.95, 12),
    mats.asanYellowMat
  );
  rightBolster.rotation.z = Math.PI / 2;
  rightBolster.position.set(0.05, 0.56, 0.88);
  asanGroup.add(asanSkirt, asanCushion, backBolster, leftBolster, rightBolster);

  // Podcast / Satsang Boom Microphone Stand in front of Asan (like frame 00:07)
  const micMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.4, metalness: 0.65 });
  const micStandBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.05, 12), micMat);
  micStandBase.position.set(-0.98, 0.03, 0.28);
  const micStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.15, 8), micMat);
  micStem.position.set(-0.98, 0.6, 0.28);
  const micArm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.48, 8), micMat);
  micArm.position.set(-0.78, 1.15, 0.16);
  micArm.rotation.set(0.25, 0, -Math.PI / 2.6);
  const micHead = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 10), micMat);
  micHead.position.set(-0.58, 1.18, 0.06);
  micHead.rotation.z = Math.PI / 3;
  asanGroup.add(micStandBase, micStem, micArm, micHead);

  keli.add(asanGroup);

  // 5. Devotee Crowd Sitting Around the Asan on the Yellow Carpet (matching video 00:00-00:06!)
  const crowdPlacements: {
    x: number;
    z: number;
    rotY: number;
    pal: { top: number; shawl?: number; pagdi?: number; mask?: boolean; skin: number; hair: number };
  }[] = [
    { x: -1.4, z: -2.4, rotY: 1.15, pal: { top: 0xf97316, shawl: 0xfbbf24, mask: true, skin: 0xd4956c, hair: 0x374151 } }, // Orange robe monk
    { x: -1.7, z: -1.3, rotY: 1.35, pal: { top: 0xfef9c3, shawl: 0xeab308, mask: true, skin: 0xc98860, hair: 0x1f2937 } },
    { x: -1.8, z: 1.4, rotY: 1.85, pal: { top: 0xec4899, shawl: 0xfde047, mask: true, skin: 0xd99b73, hair: 0x111827 } }, // Pink sari
    { x: -1.3, z: 2.5, rotY: 2.05, pal: { top: 0xf8fafc, shawl: 0xfacc15, pagdi: 0xec4899, mask: true, skin: 0xcf9068, hair: 0x1f2937 } }, // Pink turban devotee
    { x: -2.8, z: -2.1, rotY: 1.3, pal: { top: 0x3b82f6, mask: true, skin: 0xd1946d, hair: 0x111827 } },
    { x: -2.9, z: -0.9, rotY: 1.5, pal: { top: 0xe2e8f0, mask: true, skin: 0xc7885f, hair: 0x4b5563 } },
    { x: -3.0, z: 0.9, rotY: 1.65, pal: { top: 0xfef3c7, shawl: 0xf59e0b, skin: 0xd69971, hair: 0x6b7280 } },
    { x: -2.7, z: 2.2, rotY: 1.85, pal: { top: 0xdc2626, shawl: 0xfef08a, mask: true, skin: 0xce8e65, hair: 0x1f2937 } },
  ];
  crowdPlacements.forEach((c) => {
    const devotee = createSeatedDevotee(c.pal, castShadow);
    devotee.position.set(c.x, 0.5, c.z);
    devotee.rotation.y = c.rotY;
    keli.add(devotee);
  });

  // 5b. Standing Ashram Disciples (Chele) flanking Maharaj Ji's Asan & Welcoming at Keli Kunj Gate
  const standingChele: {
    x: number;
    z: number;
    rotY: number;
    pal: { robe: number; shawl: number; skin: number; hair: number; hasJuda?: boolean };
  }[] = [
    { x: 1.15, z: -2.05, rotY: -Math.PI / 2 + 0.35, pal: { robe: 0xfacc15, shawl: 0xf97316, skin: 0xd4956c, hair: 0x374151, hasJuda: true } },
    { x: 1.15, z: 2.05, rotY: -Math.PI / 2 - 0.35, pal: { robe: 0xf97316, shawl: 0xfef08a, skin: 0xc98860, hair: 0x1f2937 } },
    { x: -0.35, z: -3.45, rotY: -Math.PI / 2 + 0.6, pal: { robe: 0xfef3c7, shawl: 0xf59e0b, skin: 0xd1946d, hair: 0x4b5563, hasJuda: true } },
    { x: -0.35, z: 3.45, rotY: -Math.PI / 2 - 0.6, pal: { robe: 0xfde047, shawl: 0xd97706, skin: 0xcd8e67, hair: 0x1f2937 } },
    { x: -7.5, z: -2.6, rotY: -Math.PI / 2 + 0.45, pal: { robe: 0xf97316, shawl: 0xfde047, skin: 0xc7885f, hair: 0x1f2937 } },
    { x: -7.5, z: 2.6, rotY: -Math.PI / 2 - 0.45, pal: { robe: 0xfef08a, shawl: 0xea580c, skin: 0xd6966b, hair: 0x374151, hasJuda: true } },
  ];
  standingChele.forEach((ch) => {
    const chela = createStandingChela(ch.pal, mats, castShadow);
    chela.position.set(ch.x, 0.48, ch.z);
    chela.rotation.y = ch.rotY;
    keli.add(chela);
  });

  // 6. Sacred Central Tulsi Vrindavan Altar in Front Courtyard (world x: 11.4, z: -14.2)
  const tulsiBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 1.4), mats.sandstoneRed);
  tulsiBase.position.set(-4.6, 0.88, -4.2);
  tulsiBase.castShadow = castShadow;
  const tulsiCrown = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 1.6), mats.sandstoneCream);
  tulsiCrown.position.set(-4.6, 1.36, -4.2);
  const tulsiStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.48, 8), mats.darkWood);
  tulsiStem.position.set(-4.6, 1.64, -4.2);
  const tulsiFoliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), mats.tulsiLeaf);
  tulsiFoliage.position.set(-4.6, 2.02, -4.2);
  tulsiFoliage.castShadow = castShadow;
  keli.add(tulsiBase, tulsiCrown, tulsiStem, tulsiFoliage);

  // Warm Courtyard Lantern Light above the Asan
  const keliLight = new THREE.PointLight(0xffcf7d, 3.4, 24, 1.3);
  keliLight.position.set(0.4, 3.4, 0);
  keli.add(keliLight);

  return keli;
}

// Yamuna Ghat & Sandstone Chhatris + Boats
export function createYamunaGhat(
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const ghat = new THREE.Group();

  // Four Stepped Sandstone Levels descending toward Yamuna (-X)
  for (let s = 0; s < 4; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.45, 48),
      s % 2 === 0 ? mats.sandstoneRed : mats.sandstoneCream
    );
    step.position.set(-12.5 - s * 1.4, 0.65 - s * 0.3, 0);
    step.receiveShadow = true;
    step.castShadow = castShadow;
    ghat.add(step);
  }

  // Twin Carved Ghat Chhatri Pavilions at z = -14 and z = +14
  [-14, 14].forEach((zPos) => {
    const pav = new THREE.Group();
    pav.position.set(-13.2, 0.85, zPos);

    [-0.95, 0.95].forEach((px) => {
      [-0.95, 0.95].forEach((pz) => {
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.16, 2.6, 10),
          mats.sandstoneRed
        );
        col.position.set(px, 1.3, pz);
        col.castShadow = castShadow;
        pav.add(col);
      });
    });

    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.25, 2.5), mats.sandstoneCream);
    roof.position.y = 2.68;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mats.sandstoneRed
    );
    dome.position.y = 2.8;
    const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 8), mats.brassGold);
    kalash.position.y = 4.05;
    pav.add(roof, dome, kalash);

    const lamp = new THREE.PointLight(0xffa726, 2.2, 16, 1.5);
    lamp.position.y = 2.0;
    pav.add(lamp);

    ghat.add(pav);
  });

  // Moored Wooden Ghat Boats on Yamuna Water
  [-6, 12].forEach((bz, idx) => {
    const boat = new THREE.Group();
    boat.position.set(-20.5 - idx * 2.5, -0.08, bz);
    boat.rotation.y = idx === 0 ? 0.22 : -0.18;

    const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.45, 3.6, 10), mats.darkWood);
    hull.rotation.x = Math.PI / 2;
    hull.scale.set(1, 1, 0.55);
    hull.castShadow = castShadow;
    boat.add(hull);
    ghat.add(boat);
  });

  return ghat;
}

// Ashram Gaushala Shelter & Multi-Part Gir Cows
export function createGaushala(
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const gaushala = new THREE.Group();
  gaushala.position.set(17, 0, 14);

  // Earth/brick courtyard pad
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(13.5, 0.16, 11.5),
    new THREE.MeshStandardMaterial({ color: 0xbfa37e, roughness: 0.92 })
  );
  pad.position.y = 0.08;
  pad.receiveShadow = true;
  gaushala.add(pad);

  // Shaded Sandstone & Timber Cow Shelter
  [-3.8, 3.8].forEach((px) => {
    [-3.2, 3.2].forEach((pz) => {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.22, 3.2, 10),
        mats.sandstoneRed
      );
      post.position.set(px + 1.5, 1.7, pz);
      post.castShadow = castShadow;
      gaushala.add(post);
    });
  });

  const roof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.28, 7.8), mats.terracottaRoof);
  roof.position.set(1.5, 3.35, 0);
  roof.rotation.z = -0.08;
  roof.castShadow = castShadow;
  gaushala.add(roof);

  // Wooden Fodder Trough + Green Hay
  const trough = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 3.4), mats.darkWood);
  trough.position.set(-1.6, 0.42, 0);
  trough.castShadow = castShadow;
  const fodder = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.22, 3.1),
    new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.9 })
  );
  fodder.position.set(-1.6, 0.72, 0);
  gaushala.add(trough, fodder);

  // Multi-Part Gir Cows (Body, Hump, Neck, Head, Curved Horns, Ears, 4 Legs, Tail)
  const makeCow = (cx: number, cz: number, rotY: number) => {
    const cow = new THREE.Group();
    cow.position.set(cx, 0.16, cz);
    cow.rotation.y = rotY;

    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.95, 8, 14), mats.girCowMat);
    body.rotation.x = Math.PI / 2;
    body.position.y = 0.88;
    body.castShadow = castShadow;

    // Characteristic Gir shoulder hump
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), mats.girCowMat);
    hump.scale.set(0.85, 1.15, 0.95);
    hump.position.set(0, 1.28, 0.32);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.5, 10), mats.girCowMat);
    neck.position.set(0, 1.05, 0.72);
    neck.rotation.x = Math.PI / 4;

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.44), mats.girCowMat);
    head.position.set(0, 1.2, 0.98);
    head.rotation.x = 0.35;

    // Curved Horns & Droopy Gir Ears
    [-1, 1].forEach((side) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 8), mats.sandstoneCream);
      horn.position.set(side * 0.12, 1.38, 0.86);
      horn.rotation.set(-0.4, 0, side * 0.55);
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.05), mats.girCowMat);
      ear.position.set(side * 0.19, 1.2, 0.88);
      ear.rotation.z = side * 0.7;
      cow.add(horn, ear);
    });

    // 4 Legs
    [
      [-0.22, 0.48],
      [0.22, 0.48],
      [-0.22, -0.48],
      [0.22, -0.48],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.65, 8), mats.girCowMat);
      leg.position.set(lx, 0.34, lz);
      leg.castShadow = castShadow;
      cow.add(leg);
    });

    cow.add(body, hump, neck, head);
    return cow;
  };

  gaushala.add(
    makeCow(0.6, -1.6, -1.4),
    makeCow(1.4, 1.8, -1.8),
    makeCow(3.4, -0.2, 2.5)
  );

  return gaushala;
}

// Multi-part Kadamba Tree (Trunk, Branches, Layered Canopy, Golden Blossoms)
export function createKadambaTree(
  mats: SharedMaterials,
  scale = 1,
  castShadow = true
): THREE.Group {
  const tree = new THREE.Group();
  addShadowDisc(tree, mats.contactShadow, 2.2 * scale);

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.92 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b6e38, roughness: 0.82 });
  const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x4d8445, roughness: 0.8 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.46, 3.1, 10), barkMat);
  trunk.position.y = 1.55;
  trunk.castShadow = castShadow;
  tree.add(trunk);

  // 3 Angled Limbs
  [
    [0.55, 0.4, 0],
    [-0.5, 0.4, 0.45],
    [0.1, 0.35, -0.55],
  ].forEach(([rx, ry, rz]) => {
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.8, 8), barkMat);
    limb.position.set(rx * 0.9, 2.9, rz * 0.9);
    limb.rotation.set(rz * 0.8, ry, -rx * 0.8);
    tree.add(limb);
  });

  // Layered Foliage Crown + Golden Kadamba Flowers
  const crownOffsets = [
    [0, 3.9, 0, 1.75, leafMat],
    [-1.1, 3.35, 0.7, 1.3, leafLightMat],
    [1.15, 3.4, -0.6, 1.35, leafMat],
    [0.3, 3.55, 1.1, 1.25, leafLightMat],
    [-0.4, 4.45, -0.4, 1.15, leafLightMat],
  ] as const;

  crownOffsets.forEach(([x, y, z, r, m]) => {
    const blob = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), m);
    blob.position.set(x, y, z);
    blob.castShadow = castShadow;
    tree.add(blob);
  });

  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI * 2 * i) / 6;
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), mats.marigold);
    bloom.position.set(Math.cos(angle) * 1.45, 3.6 + (i % 2) * 0.4, Math.sin(angle) * 1.45);
    tree.add(bloom);
  }

  tree.scale.setScalar(scale);
  return tree;
}

// Multi-part Seva Pedestal Landmarks
export function createSevaLandmark(
  type: string,
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const g = new THREE.Group();
  addShadowDisc(g, mats.contactShadow, 0.9);

  if (type === 'DIYA') {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 0.5, 10), mats.sandstoneRed);
    stone.position.y = 0.25;
    stone.castShadow = castShadow;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.25, 0.22, 12), mats.brassGold);
    bowl.position.y = 0.6;
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.1, 0.28, 8),
      new THREE.MeshBasicMaterial({ color: 0xfde047 })
    );
    flame.position.y = 0.84;
    const glow = new THREE.PointLight(0xffa726, 1.8, 10, 1.5);
    glow.position.y = 1.0;
    g.add(stone, bowl, flame, glow);
  } else if (type === 'PRASADAM') {
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.78, 1.0), mats.darkWood);
    table.position.y = 0.39;
    table.castShadow = castShadow;
    const pot1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mats.brassGold);
    pot1.position.set(-0.35, 0.96, 0);
    const pot2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.34, 12), mats.brassGold);
    pot2.position.set(0.35, 0.95, 0);
    g.add(table, pot1, pot2);
  } else {
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 0.68, 8), mats.sandstoneCream);
    pedestal.position.y = 0.34;
    pedestal.castShadow = castShadow;
    const kalash = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), mats.brassGold);
    kalash.position.y = 0.86;
    g.add(pedestal, kalash);
  }

  return g;
}

// Grand Sunlit Marble Lotus Fountain & Hedge Ring outside Radha Keli Kunj
export function createLotusFountainPlaza(
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const f = new THREE.Group();

  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x3b6e35, roughness: 0.88 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.14,
    metalness: 0.55,
  });

  // Outer green manicured hedge ring
  const hedgeRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.28, 10, 28), hedgeMat);
  hedgeRing.rotation.x = Math.PI / 2;
  hedgeRing.position.y = 0.22;
  hedgeRing.castShadow = castShadow;
  hedgeRing.receiveShadow = true;

  // Marble fountain basin rim
  const basinWall = new THREE.Mesh(
    new THREE.CylinderGeometry(2.25, 2.38, 0.48, 24),
    mats.sandstoneCream
  );
  basinWall.position.y = 0.24;
  basinWall.castShadow = castShadow;
  basinWall.receiveShadow = true;

  // Sparkling pool surface
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.08, 24), waterMat);
  pool.position.y = 0.45;

  // Tiered center lotus fountain column
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 1.35, 14), mats.sandstoneCream);
  col.position.y = 0.92;
  col.castShadow = castShadow;
  const bowlLower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.45, 0.24, 16), mats.sandstoneCream);
  bowlLower.position.y = 1.15;
  const bowlUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.25, 0.2, 14), mats.sandstoneCream);
  bowlUpper.position.y = 1.68;
  const brassFinial = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mats.brassGold);
  brassFinial.position.y = 1.92;

  f.add(hedgeRing, basinWall, pool, col, bowlLower, bowlUpper, brassFinial);
  return f;
}

// Graceful Vrindavan Ashram Palm Tree
export function createPalmTree(
  mats: SharedMaterials,
  scale = 1,
  castShadow = true
): THREE.Group {
  const palm = new THREE.Group();
  addShadowDisc(palm, mats.contactShadow, 1.6 * scale);

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.9 });
  const frondMat = new THREE.MeshStandardMaterial({
    color: 0x2f7d32,
    roughness: 0.72,
    side: THREE.DoubleSide,
  });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 4.8, 10), barkMat);
  trunk.position.y = 2.4;
  trunk.castShadow = castShadow;
  palm.add(trunk);

  for (let i = 0; i < 7; i++) {
    const angle = (Math.PI * 2 * i) / 7;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.3, 5), frondMat);
    frond.position.set(Math.cos(angle) * 0.9, 4.75, Math.sin(angle) * 0.9);
    frond.rotation.set(0, -angle, -Math.PI / 2.6);
    frond.scale.set(0.55, 1, 0.25);
    frond.castShadow = castShadow;
    palm.add(frond);
  }

  palm.scale.setScalar(scale);
  return palm;
}

// Realistic Multi-Part Vrindavan Residential House / Haveli (where local people live)
export function createVrindavanHouse(
  opts: {
    wallColor: number;
    trimColor: number;
    floors: 1 | 2;
    width?: number;
    depth?: number;
  },
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const house = new THREE.Group();
  const w = opts.width ?? 6.8;
  const d = opts.depth ?? 5.6;
  const floorH = 3.1;
  const totalH = opts.floors * floorH;

  const wallMat = new THREE.MeshStandardMaterial({
    color: opts.wallColor,
    roughness: 0.84,
    metalness: 0.03,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: opts.trimColor,
    roughness: 0.72,
    metalness: 0.05,
  });
  const windowGlassMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.16,
    metalness: 0.65,
  });
  const balconyRailMat = new THREE.MeshStandardMaterial({
    color: 0x27272a,
    roughness: 0.45,
    metalness: 0.72,
  });

  // 1. Raised Plinth & Front Entry Steps
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.36, d + 0.5), mats.sandstoneCream);
  plinth.position.y = 0.18;
  plinth.receiveShadow = true;
  plinth.castShadow = castShadow;
  house.add(plinth);

  const step1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.7), mats.sandstoneRed);
  step1.position.set(0, 0.08, d / 2 + 0.55);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.18, 0.45), mats.sandstoneCream);
  step2.position.set(0, 0.25, d / 2 + 0.25);
  house.add(step1, step2);

  // 2. Main House Body
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, totalH, d), wallMat);
  body.position.y = 0.36 + totalH / 2;
  body.castShadow = castShadow;
  body.receiveShadow = true;
  house.add(body);

  // 3. Molded Floor Band & Terrace Parapet Wall
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.24, d + 0.35), trimMat);
  cornice.position.y = 0.36 + totalH;
  cornice.castShadow = castShadow;
  house.add(cornice);

  // Rooftop Parapet Walls (4 edges)
  const parapetH = 0.72;
  const pY = 0.36 + totalH + parapetH / 2;
  [
    [0, pY, d / 2 + 0.05, w + 0.25, parapetH, 0.18],
    [0, pY, -d / 2 - 0.05, w + 0.25, parapetH, 0.18],
    [-w / 2 - 0.05, pY, 0, 0.18, parapetH, d],
    [w / 2 + 0.05, pY, 0, 0.18, parapetH, d],
  ].forEach(([px, py, pz, bw, bh, bd]) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), trimMat);
    p.position.set(px, py, pz);
    p.castShadow = castShadow;
    house.add(p);
  });

  // 4. Rooftop Stairwell Mumty + Water Tank (classic real Indian home silhouette)
  const mumty = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.5, 2.0), wallMat);
  mumty.position.set(-w * 0.2, 0.36 + totalH + 0.75, -d * 0.18);
  mumty.castShadow = castShadow;
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 1.05, 12), tankMat);
  tank.position.set(w * 0.24, 0.36 + totalH + 0.55, -d * 0.2);
  house.add(mumty, tank);

  // 5. Wooden Main Front Door + Canopy Chhajja + Warm Porch Lamp
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.35, 0.16), trimMat);
  doorFrame.position.set(0, 1.52, d / 2 + 0.03);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.18, 0.12), mats.darkWood);
  door.position.set(0, 1.44, d / 2 + 0.08);
  const porchAwning = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.9), mats.terracottaRoof);
  porchAwning.position.set(0, 2.8, d / 2 + 0.42);
  porchAwning.rotation.x = 0.2;
  porchAwning.castShadow = castShadow;
  const porchLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  porchLamp.position.set(0.92, 2.45, d / 2 + 0.18);
  house.add(doorFrame, door, porchAwning, porchLamp);

  // 6. Ground & Upper Floor Framed Windows + Balconies
  for (let fl = 0; fl < opts.floors; fl++) {
    const wy = 1.65 + fl * floorH;
    [-w * 0.3, w * 0.3].forEach((wx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.12), trimMat);
      frame.position.set(wx, wy, d / 2 + 0.04);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.1), windowGlassMat);
      glass.position.set(wx, wy, d / 2 + 0.07);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.12, 0.28), mats.sandstoneCream);
      sill.position.set(wx, wy - 0.62, d / 2 + 0.14);
      house.add(frame, glass, sill);
    });

    if (fl === 1) {
      // Upper Front Balcony Slab + Iron Railing
      const balFloor = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.16, 1.05), mats.sandstoneCream);
      balFloor.position.set(0, 0.36 + floorH, d / 2 + 0.5);
      balFloor.castShadow = castShadow;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.08, 0.08), balconyRailMat);
      topRail.position.set(0, 0.36 + floorH + 0.85, d / 2 + 0.98);
      const frontGlassRail = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.68, 0.65, 0.05),
        balconyRailMat
      );
      frontGlassRail.position.set(0, 0.36 + floorH + 0.42, d / 2 + 0.98);
      house.add(balFloor, topRail, frontGlassRail);
    }
  }

  return house;
}

// Local Vrindavan Prasad / Flower / Tea Stall beside Road
export function createLocalShopStall(
  canopyColor: number,
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const shop = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5ebd6, roughness: 0.85 });
  const canopyMat = new THREE.MeshStandardMaterial({
    color: canopyColor,
    roughness: 0.78,
    side: THREE.DoubleSide,
  });

  const kiosk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.7, 2.8), wallMat);
  kiosk.position.y = 1.35;
  kiosk.castShadow = castShadow;
  kiosk.receiveShadow = true;

  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.92, 0.7), mats.darkWood);
  counter.position.set(0, 0.46, 1.65);
  counter.castShadow = castShadow;

  const roof = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.2, 3.2), mats.sandstoneRed);
  roof.position.y = 2.8;
  roof.castShadow = castShadow;

  const awning = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.1, 1.55), canopyMat);
  awning.position.set(0, 2.35, 1.85);
  awning.rotation.x = 0.32;
  awning.castShadow = castShadow;

  const jar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.36, 10), mats.brassGold);
  jar1.position.set(-0.9, 1.1, 1.65);
  const jar2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), mats.marigold);
  jar2.position.set(0.4, 1.08, 1.65);
  const jar3 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.32, 10), mats.brassGold);
  jar3.position.set(1.1, 1.08, 1.65);

  shop.add(kiosk, counter, roof, awning, jar1, jar2, jar3);
  return shop;
}

// Ornate Vrindavan Street Lamp
export function createStreetLamp(mats: SharedMaterials, castShadow: boolean): THREE.Group {
  const lamp = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    roughness: 0.45,
    metalness: 0.72,
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.55, 10), ironMat);
  base.position.y = 0.275;
  base.castShadow = castShadow;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.8, 10), ironMat);
  pole.position.y = 2.4;
  pole.castShadow = castShadow;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.07, 0.07), ironMat);
  arm.position.set(0.32, 4.18, 0);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 8), mats.brassGold);
  cap.position.set(0.65, 4.12, 0);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
  );
  bulb.position.set(0.65, 3.95, 0);

  lamp.add(base, pole, arm, cap, bulb);
  return lamp;
}

// Parked Indian E-Rickshaw for Authentic Vrindavan Street Life
export function createAutoRickshaw(
  bodyColor: number,
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const rick = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.45, metalness: 0.35 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.88 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.2, metalness: 0.4 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.3, 2.35), mats.darkWood);
  chassis.position.y = 0.38;
  chassis.castShadow = castShadow;
  const cabinFront = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.72, 0.75), bodyMat);
  cabinFront.position.set(0, 0.78, 0.75);
  cabinFront.castShadow = castShadow;
  const passengerBox = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.72, 1.35), bodyMat);
  passengerBox.position.set(0, 0.78, -0.45);
  passengerBox.castShadow = castShadow;
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.55, 0.08), glassMat);
  windshield.position.set(0, 1.35, 0.92);
  windshield.rotation.x = -0.2;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 2.15), mats.sandstoneCream);
  roof.position.set(0, 1.68, -0.05);
  roof.castShadow = castShadow;

  // 3 Wheels
  [
    [0, 0.26, 0.85],
    [-0.64, 0.26, -0.75],
    [0.64, 0.26, -0.75],
  ].forEach(([wx, wy, wz]) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.14, 14), tireMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, wy, wz);
    wheel.castShadow = castShadow;
    rick.add(wheel);
  });

  rick.add(chassis, cabinFront, passengerBox, windshield, roof);
  return rick;
}

// Shri Radha Rani Mandir — Grand Red/Cream Sandstone & Marble Temple where Maharaj Ji performs pure Naam Jap
export function createRadhaRaniMandir(
  mats: SharedMaterials,
  castShadow: boolean
): { group: THREE.Group; flagMesh: THREE.Mesh; altarLight: THREE.PointLight } {
  const mandir = new THREE.Group();
  mandir.position.set(RADHA_MANDIR_WORLD.x, 0, RADHA_MANDIR_WORLD.z);

  // 1. Stepped Jagati Marble & Sandstone Plinth (9.6m x 9.6m)
  const jagatiBase = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.44, 10.0), mats.sandstoneRed);
  jagatiBase.position.y = 0.22;
  jagatiBase.receiveShadow = true;
  jagatiBase.castShadow = castShadow;
  mandir.add(jagatiBase);

  const marbleFloor = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.06, 9.4), mats.courtyardTile);
  marbleFloor.position.y = 0.47;
  marbleFloor.receiveShadow = true;
  mandir.add(marbleFloor);

  // North Grand Entrance Steps (facing Keli Kunj Main Road z = 2.5)
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(3.8 + s * 0.4, 0.14, 0.65),
      s % 2 === 0 ? mats.sandstoneCream : mats.sandstoneRed
    );
    step.position.set(0, 0.36 - s * 0.13, -5.2 - s * 0.5);
    step.receiveShadow = true;
    step.castShadow = castShadow;
    mandir.add(step);
  }

  // Ornate Entrance Torana Columns & Signboard "श्री राधा रानी मंदिर"
  [-1.7, 1.7].forEach((px) => {
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.3, 3.8, 12),
      mats.sandstoneRed
    );
    col.position.set(px, 2.35, -4.3);
    col.castShadow = castShadow;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.68), mats.sandstoneCream);
    cap.position.set(px, 4.3, -4.3);
    const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 10), mats.brassGold);
    kalash.position.set(px, 4.65, -4.3);
    mandir.add(col, cap, kalash);
  });

  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.78, 0.72), mats.sandstoneRed);
  archBeam.position.set(0, 4.48, -4.3);
  archBeam.castShadow = castShadow;
  const sign = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.76, 0.14), mats.radhaMandirSignMat);
  sign.position.set(0, 4.5, -4.7);
  mandir.add(archBeam, sign);

  // Marigold garlands over temple doorway
  for (let i = -3; i <= 3; i++) {
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), mats.marigold);
    bloom.position.set(i * 0.45, 3.92 - Math.cos(i * 0.45) * 0.22, -4.3);
    mandir.add(bloom);
  }

  // Hanging Brass Temple Bell (Ghanti) in the Entrance Mandapa
  const bellChain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.7, 8),
    mats.brassGold
  );
  bellChain.position.set(0, 3.72, -3.5);
  const bellCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.36, 12),
    mats.brassGold
  );
  bellCone.position.set(0, 3.25, -3.5);
  mandir.add(bellChain, bellCone);

  // Open Mandapa Pillared Pavilion (North half)
  [
    [-3.6, -2.1],
    [3.6, -2.1],
    [-3.6, 0.6],
    [3.6, 0.6],
  ].forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.25, 3.5, 12),
      mats.sandstoneCream
    );
    pillar.position.set(px, 2.22, pz);
    pillar.castShadow = castShadow;
    mandir.add(pillar);
  });

  const mandapaRoof = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.35, 5.4), mats.sandstoneRed);
  mandapaRoof.position.set(0, 4.12, -1.5);
  mandapaRoof.castShadow = castShadow;
  const mandapaDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
    mats.sandstoneCream
  );
  mandapaDome.position.set(0, 4.25, -1.5);
  mandapaDome.castShadow = castShadow;
  const mandapaKalash = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 10), mats.brassGold);
  mandapaKalash.position.set(0, 5.85, -1.5);
  mandir.add(mandapaRoof, mandapaDome, mandapaKalash);

  // 2. Sacred Garbhagriha Sanctum (South back half, facing North toward player entering)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.2, 0.48), mats.sandstoneRed);
  backWall.position.set(0, 2.58, 3.9);
  backWall.castShadow = castShadow;
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.48, 4.2, 3.6), mats.sandstoneRed);
  leftWall.position.set(-2.66, 2.58, 2.25);
  leftWall.castShadow = castShadow;
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.48, 4.2, 3.6), mats.sandstoneRed);
  rightWall.position.set(2.66, 2.58, 2.25);
  rightWall.castShadow = castShadow;
  mandir.add(backWall, leftWall, rightWall);

  // Altar Pedestal & Glowing Shri Radha-Krishna Darshan Panel
  const altarBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.72, 1.35), mats.sandstoneCream);
  altarBase.position.set(0, 0.84, 3.0);
  altarBase.receiveShadow = true;
  const darshanFrame = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.65, 0.14), mats.brassGold);
  darshanFrame.position.set(0, 2.45, 3.55);
  const darshanPanel = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 2.45, 0.16),
    mats.radhaKrishnaDarshanMat
  );
  darshanPanel.position.set(0, 2.45, 3.52);
  mandir.add(altarBase, darshanFrame, darshanPanel);

  // Golden Aarti Diyas flanking the Altar
  [-1.25, 1.25].forEach((dx) => {
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.75, 10), mats.brassGold);
    stand.position.set(dx, 0.86, 2.1);
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.24, 8),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    flame.position.set(dx, 1.38, 2.1);
    mandir.add(stand, flame);
  });

  // 3. Multi-Tiered Nagara Shikhara Spire + Amalaka + Brass Kalash + Animated Saffron Dhwaja
  const shikharaTiers: [number, number, number, number, THREE.Material][] = [
    [4.4, 4.4, 1.2, 5.2, mats.sandstoneCream],
    [3.5, 3.5, 1.35, 6.45, mats.sandstoneRed],
    [2.55, 2.55, 1.35, 7.8, mats.sandstoneCream],
    [1.65, 1.65, 1.2, 9.05, mats.sandstoneRed],
  ];
  shikharaTiers.forEach(([w, d, h, y, mat]) => {
    const tier = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    tier.position.set(0, y, 2.45);
    tier.castShadow = castShadow;
    mandir.add(tier);
  });

  const amalaka = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.22, 10, 18), mats.sandstoneCream);
  amalaka.rotation.x = Math.PI / 2;
  amalaka.position.set(0, 9.8, 2.45);
  const spireKalash = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.05, 12), mats.brassGold);
  spireKalash.position.set(0, 10.45, 2.45);
  const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.9, 8), mats.brassGold);
  flagPole.position.set(0, 11.4, 2.45);

  const flagGeo = new THREE.PlaneGeometry(1.35, 0.62, 6, 2);
  flagGeo.translate(0.68, 0, 0);
  const flagMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.65,
    side: THREE.DoubleSide,
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0, 12.0, 2.45);
  mandir.add(amalaka, spireKalash, flagPole, flagMesh);

  // Warm Sacred Garbhagriha Illumination
  const altarLight = new THREE.PointLight(0xffb74d, 4.2, 22, 1.35);
  altarLight.position.set(0, 2.9, 1.6);
  mandir.add(altarLight);

  return { group: mandir, flagMesh, altarLight };
}

// Ornate Sandstone Flower & Tulsi Planter for Plazas & Temple Approaches
export function createOrnamentalPlanter(
  mats: SharedMaterials,
  castShadow: boolean
): THREE.Group {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.38, 0.58, 10), mats.sandstoneRed);
  pot.position.y = 0.29;
  pot.castShadow = castShadow;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.52, 0.1, 10), mats.sandstoneCream);
  rim.position.y = 0.62;
  const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 1), mats.tulsiLeaf);
  bush.position.y = 0.94;
  bush.castShadow = castShadow;
  const flower1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), mats.marigold);
  flower1.position.set(0.24, 1.12, 0.18);
  const flower2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), mats.marigold);
  flower2.position.set(-0.22, 1.05, -0.15);
  g.add(pot, rim, bush, flower1, flower2);
  return g;
}

