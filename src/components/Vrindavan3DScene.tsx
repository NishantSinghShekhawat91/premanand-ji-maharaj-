import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PLAYER_SPAWN_3D, SEEKER_SCENARIOS, SEVA_SPOTS } from '../data/satsangData';
import {
  AnimatedMaharajRig,
  AnimatedSeekerRig,
  createAutoRickshaw,
  createGaushala,
  createKadambaTree,
  createLocalShopStall,
  createLotusFountainPlaza,
  createMaharajJiModel,
  createOrnamentalPlanter,
  createPalmTree,
  createRadhaKeliKunj,
  createRadhaRaniMandir,
  createSeekerModel,
  createSevaLandmark,
  createStreetLamp,
  createVrindavanHouse,
  createYamunaGhat,
  KELI_KUNJ_ASAN_WORLD,
  RADHA_MANDIR_WORLD,
  SharedMaterials,
} from '../three/builders';
import {
  createAsphaltBumpTexture,
  createAsphaltRoadTexture,
  createContactShadowTexture,
  createCourtyardTileTexture,
  createDarbarBackdropTexture,
  createDarbarCarpetTexture,
  createGirCowTexture,
  createGroundTexture,
  createMaharajFaceTexture,
  createMarbleBumpTexture,
  createRadhaKrishnaDarshanTexture,
  createSandstoneTexture,
  createSignboardTexture,
  createSkyDomeTexture,
  createStoneBumpTexture,
} from '../three/textures';
import { CameraMode, MoveDirection, SeekerScenario, SevaSpot, TimePhase } from '../types/game';

interface Vrindavan3DSceneProps {
  isPlaying: boolean;
  timePhase: TimePhase;
  cameraMode: CameraMode;
  isRunning: boolean;
  isSeatedOnAsan: boolean;
  activeSeekerId: string | null;
  dpadInputRef: React.MutableRefObject<Record<MoveDirection, boolean>>;
  joystickRef: React.MutableRefObject<{ x: number; y: number }>;
  camNudgeRef: React.MutableRefObject<{ yaw: number }>;
  minimapRef: React.MutableRefObject<{ playerX: number; playerZ: number; camYaw: number }>;
  guidedSeekerIds: string[];
  sevaCooldowns: Record<string, number>;
  chantPulseTrigger: number;
  interactTrigger: number;
  jumpTrigger: number;
  onInteractSeeker: (seeker: SeekerScenario) => void;
  onInteractSeva: (seva: SevaSpot) => void;
  onSitAtAsan: () => void;
  onStandUp: () => void;
  onInteractVisitingDevotee: () => void;
  onRadhaMandirPresenceChange: (inside: boolean) => void;
  onCollectBead: (kind: 'LOTUS_PETAL' | 'TULSI_BEAD') => void;
  onDissolveObstacle: (label: string) => void;
  onObstacleTouch: (label: string) => void;
  onNearbyTargetChange: (
    target:
      | { kind: 'SEEKER'; seeker: SeekerScenario }
      | { kind: 'SEVA'; seva: SevaSpot; cooldown: number }
      | { kind: 'ASAN' }
      | null
  ) => void;
}

interface Obstacle3D {
  id: string;
  label: string;
  mesh: THREE.Group;
  vx: number;
  vz: number;
  active: boolean;
  respawnTimer: number;
}

interface Bead3D {
  id: string;
  kind: 'LOTUS_PETAL' | 'TULSI_BEAD';
  mesh: THREE.Mesh;
  collected: boolean;
  phaseOffset: number;
}

interface LotusWave3D {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
}

// Module-scope reusable math objects (Zero GC inside render loop)
const _vec3 = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _planeHit = new THREE.Vector3();
const _skyTarget = new THREE.Color();
const _sunColorTarget = new THREE.Color();

const INTERACT_RADIUS_3D = 3.2;
const WALK_SPEED = 5.8;
const RUN_SPEED = 10.8;

export const Vrindavan3DScene: React.FC<Vrindavan3DSceneProps> = ({
  isPlaying,
  timePhase,
  cameraMode,
  isRunning,
  isSeatedOnAsan,
  activeSeekerId,
  dpadInputRef,
  joystickRef,
  camNudgeRef,
  minimapRef,
  guidedSeekerIds,
  sevaCooldowns,
  chantPulseTrigger,
  interactTrigger,
  jumpTrigger,
  onInteractSeeker,
  onInteractSeva,
  onSitAtAsan,
  onStandUp,
  onInteractVisitingDevotee,
  onRadhaMandirPresenceChange,
  onCollectBead,
  onDissolveObstacle,
  onObstacleTouch,
  onNearbyTargetChange,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);

  const propsRef = useRef({
    isPlaying,
    timePhase,
    cameraMode,
    isRunning,
    isSeatedOnAsan,
    activeSeekerId,
    dpadInputRef,
    joystickRef,
    camNudgeRef,
    minimapRef,
    guidedSeekerIds,
    sevaCooldowns,
    onInteractSeeker,
    onInteractSeva,
    onSitAtAsan,
    onStandUp,
    onInteractVisitingDevotee,
    onRadhaMandirPresenceChange,
    onCollectBead,
    onDissolveObstacle,
    onObstacleTouch,
    onNearbyTargetChange,
  });

  useEffect(() => {
    propsRef.current = {
      isPlaying,
      timePhase,
      cameraMode,
      isRunning,
      isSeatedOnAsan,
      activeSeekerId,
      dpadInputRef,
      joystickRef,
      camNudgeRef,
      minimapRef,
      guidedSeekerIds,
      sevaCooldowns,
      onInteractSeeker,
      onInteractSeva,
      onSitAtAsan,
      onStandUp,
      onInteractVisitingDevotee,
      onRadhaMandirPresenceChange,
      onCollectBead,
      onDissolveObstacle,
      onObstacleTouch,
      onNearbyTargetChange,
    };
  }, [
    isPlaying,
    timePhase,
    cameraMode,
    isRunning,
    isSeatedOnAsan,
    activeSeekerId,
    dpadInputRef,
    joystickRef,
    camNudgeRef,
    minimapRef,
    guidedSeekerIds,
    sevaCooldowns,
    onInteractSeeker,
    onInteractSeva,
    onSitAtAsan,
    onStandUp,
    onInteractVisitingDevotee,
    onRadhaMandirPresenceChange,
    onCollectBead,
    onDissolveObstacle,
    onObstacleTouch,
    onNearbyTargetChange,
  ]);

  const simRef = useRef<{
    playerPos: THREE.Vector3;
    playerYaw: number;
    walkCycle: number;
    jumpOffset: number;
    jumpVel: number;
    invulnTimer: number;
    moveTarget: THREE.Vector3 | null;
    pendingAction:
      | { kind: 'SEEKER'; seeker: SeekerScenario }
      | { kind: 'SEVA'; seva: SevaSpot }
      | { kind: 'ASAN' }
      | { kind: 'VISITING_DEVOTEE' }
      | null;
    keys: Record<string, boolean>;
    prevCamMode: CameraMode;
    visitorPos: THREE.Vector3;
    visitorWalkCycle: number;
    spawnChantWave: () => void;
    triggerProximityInteract: () => void;
    triggerJump: () => void;
  }>({
    playerPos: new THREE.Vector3(PLAYER_SPAWN_3D.x, 0.48, PLAYER_SPAWN_3D.z),
    playerYaw: Math.PI / 2,
    walkCycle: 0,
    jumpOffset: 0,
    jumpVel: 0,
    invulnTimer: 0,
    moveTarget: null,
    pendingAction: null,
    keys: {},
    prevCamMode: cameraMode,
    visitorPos: new THREE.Vector3(8.6, 0.48, -10.2),
    visitorWalkCycle: 0,
    spawnChantWave: () => {},
    triggerProximityInteract: () => {},
    triggerJump: () => {},
  });

  useEffect(() => {
    if (chantPulseTrigger > 0) {
      simRef.current.spawnChantWave();
    }
  }, [chantPulseTrigger]);

  useEffect(() => {
    if (interactTrigger > 0) {
      simRef.current.triggerProximityInteract();
    }
  }, [interactTrigger]);

  useEffect(() => {
    if (jumpTrigger > 0) {
      simRef.current.triggerJump();
    }
  }, [jumpTrigger]);

  // Keyboard movement listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'INPUT'
      ) {
        return;
      }
      const k = e.key.toLowerCase();
      simRef.current.keys[k] = true;
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        simRef.current.moveTarget = null;
        simRef.current.pendingAction = null;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      simRef.current.keys[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Initialize Three.js WebGL scene once on mount
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL Detection (SwiftShader / llvmpipe / headless)
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('WebGL is unavailable on this device.');
      return;
    }

    const castShadow = !isSoftwareGl;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = castShadow;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(240, container.clientHeight);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError('3D graphics context paused. Refresh or resume to continue.');
    };
    const onContextRestored = () => {
      setWebglError(null);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // 2. Scene, Crisp Daylight Fog & Studio Environment Reflection
    const scene = new THREE.Scene();
    const initialBg = new THREE.Color(0x7eaac4);
    scene.background = initialBg;
    const fog = new THREE.FogExp2(0x7eaac4, 0.0082);
    scene.fog = fog;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;
    pmremGenerator.dispose();

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // 3. Camera & OrbitControls (Start looking clearly at Radha Keli Kunj & Maharaj Ji)
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.2, 220);
    camera.position.set(PLAYER_SPAWN_3D.x - 8.5, 6.2, PLAYER_SPAWN_3D.z + 8.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minPolarAngle = 0.22;
    controls.minDistance = 4.2;
    controls.maxDistance = 38;
    controls.enablePan = false;
    controls.target.set(PLAYER_SPAWN_3D.x, 1.4, PLAYER_SPAWN_3D.z);

    // 4. Three-Point Warm/Cool Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xaad0ff, 0x7a5c3d, 0.92);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe4b8, 2.25);
    sunLight.position.set(22, 28, 16);
    sunLight.castShadow = castShadow;
    if (castShadow) {
      sunLight.shadow.mapSize.set(2048, 2048);
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 115;
      const d = 48;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
      sunLight.shadow.bias = -0.0005;
      sunLight.shadow.normalBias = 0.02;
    }
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.62);
    rimLight.position.set(-24, 14, -18);
    scene.add(rimLight);

    // 5. Shared Procedural Textures, Bump Maps & PBR Materials
    const sandstoneRedTex = createSandstoneTexture('#A94B31', '#6E2A19', maxAnisotropy, 3, 2);
    const sandstoneCreamTex = createSandstoneTexture('#E4CFAF', '#B69973', maxAnisotropy, 3, 2);
    const stoneBumpTex = createStoneBumpTexture(maxAnisotropy, 3, 2);
    const courtyardTex = createCourtyardTileTexture(maxAnisotropy);
    const marbleBumpTex = createMarbleBumpTexture(maxAnisotropy);
    const groundTex = createGroundTexture(maxAnisotropy);
    const girCowTex = createGirCowTexture(maxAnisotropy);
    const keliSignTex = createSignboardTexture(
      'श्री राधा केलि कुंज',
      'RADHA KELI KUNJ · PREMANAND JI MAHARAJ',
      maxAnisotropy
    );
    const radhaMandirSignTex = createSignboardTexture(
      'श्री राधा रानी मंदिर',
      'SHRI RADHA RANI MANDIR · VRINDAVAN',
      maxAnisotropy
    );
    const radhaDarshanTex = createRadhaKrishnaDarshanTexture(maxAnisotropy);
    const shadowTex = createContactShadowTexture();
    const maharajFaceTex = createMaharajFaceTexture(maxAnisotropy);
    const darbarBackdropTex = createDarbarBackdropTexture(maxAnisotropy);
    const darbarCarpetTex = createDarbarCarpetTexture(maxAnisotropy);
    const asphaltTex = createAsphaltRoadTexture(maxAnisotropy);
    const asphaltBumpTex = createAsphaltBumpTexture(maxAnisotropy);

    const mats: SharedMaterials = {
      sandstoneRed: new THREE.MeshStandardMaterial({
        map: sandstoneRedTex,
        bumpMap: stoneBumpTex,
        bumpScale: 0.045,
        roughness: 0.82,
        metalness: 0.04,
      }),
      sandstoneCream: new THREE.MeshStandardMaterial({
        map: sandstoneCreamTex,
        bumpMap: stoneBumpTex,
        bumpScale: 0.035,
        roughness: 0.76,
        metalness: 0.04,
      }),
      courtyardTile: new THREE.MeshStandardMaterial({
        map: courtyardTex,
        bumpMap: marbleBumpTex,
        bumpScale: 0.018,
        roughness: 0.44,
        metalness: 0.08,
      }),
      terracottaRoof: new THREE.MeshStandardMaterial({
        color: 0x9c4228,
        bumpMap: stoneBumpTex,
        bumpScale: 0.03,
        roughness: 0.82,
        metalness: 0.04,
      }),
      brassGold: new THREE.MeshStandardMaterial({
        color: 0xeab308,
        roughness: 0.22,
        metalness: 0.9,
      }),
      darkWood: new THREE.MeshStandardMaterial({
        color: 0x5c3a21,
        roughness: 0.78,
        metalness: 0.05,
      }),
      marigold: new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        roughness: 0.65,
      }),
      tulsiLeaf: new THREE.MeshStandardMaterial({
        color: 0x2e6f32,
        roughness: 0.76,
      }),
      contactShadow: new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.48,
      }),
      girCowMat: new THREE.MeshStandardMaterial({
        map: girCowTex,
        roughness: 0.78,
      }),
      keliKunjSignMat: new THREE.MeshStandardMaterial({
        map: keliSignTex,
        roughness: 0.42,
        metalness: 0.14,
      }),
      radhaMandirSignMat: new THREE.MeshStandardMaterial({
        map: radhaMandirSignTex,
        roughness: 0.4,
        metalness: 0.16,
      }),
      radhaKrishnaDarshanMat: new THREE.MeshStandardMaterial({
        map: radhaDarshanTex,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.35,
        roughness: 0.38,
        metalness: 0.15,
      }),
      maharajFaceMat: new THREE.MeshStandardMaterial({
        map: maharajFaceTex,
        roughness: 0.56,
        metalness: 0.02,
      }),
      darbarBackdropMat: new THREE.MeshStandardMaterial({
        map: darbarBackdropTex,
        roughness: 0.5,
        metalness: 0.24,
      }),
      darbarCarpetMat: new THREE.MeshStandardMaterial({
        map: darbarCarpetTex,
        roughness: 0.86,
        metalness: 0.02,
      }),
      asanYellowMat: new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        roughness: 0.72,
        metalness: 0.04,
      }),
    };

    const skyDomeTex = createSkyDomeTexture();
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(120, 28, 18),
      new THREE.MeshBasicMaterial({ map: skyDomeTex, side: THREE.BackSide, fog: false })
    );
    scene.add(skyDome);

    // Warm Golden Solar Disc & Corona in Sky aligned with SunLight
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff8dc, fog: false })
    );
    sunDisc.position.set(52, 58, 36);
    scene.add(sunDisc);

    // 6. Vast Vrindavan Terrain + Luminous Marble Plaza + Parikrama Sandstone Paths
    const groundGeo = new THREE.PlaneGeometry(180, 180);
    const groundMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.9,
      metalness: 0.02,
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Sunlit Marble Courtyard Plaza directly outside Radha Keli Kunj Entrance
    const marblePlazaMat = new THREE.MeshStandardMaterial({
      map: courtyardTex,
      bumpMap: marbleBumpTex,
      bumpScale: 0.015,
      roughness: 0.3,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const marblePlaza = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.08, 18), marblePlazaMat);
    marblePlaza.position.set(1.2, 0.04, -10);
    marblePlaza.receiveShadow = true;
    scene.add(marblePlaza);

    // Parikrama Sandstone Walkways
    const pathMat = new THREE.MeshStandardMaterial({
      map: sandstoneCreamTex,
      bumpMap: stoneBumpTex,
      bumpScale: 0.02,
      roughness: 0.52,
      metalness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const addPathSegment = (x: number, z: number, w: number, l: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, l), pathMat);
      m.position.set(x, 0.03, z);
      m.receiveShadow = true;
      scene.add(m);
    };
    addPathSegment(-1.5, 0, 21, 3.8); // Ghat to Radha Keli Kunj Gate
    addPathSegment(-2, 0, 3.8, 44); // North-South Parikrama Marg
    addPathSegment(7, 14, 18, 3.4); // Path to Ashram Gaushala
    addPathSegment(7, -14, 16, 3.2); // North Path
    addPathSegment(RADHA_MANDIR_WORLD.x, 7.6, 4.4, 6.4); // Stone Path to Shri Radha Rani Mandir Steps

    // Real Paved Asphalt Roads & Sidewalks Connecting Vrindavan Colony
    const roadNSMat = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      bumpMap: asphaltBumpTex,
      bumpScale: 0.028,
      roughness: 0.72,
      metalness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const asphaltEW = asphaltTex.clone();
    asphaltEW.needsUpdate = true;
    asphaltEW.center.set(0.5, 0.5);
    asphaltEW.rotation = Math.PI / 2;
    const roadEWMat = new THREE.MeshStandardMaterial({
      map: asphaltEW,
      bumpMap: asphaltBumpTex,
      bumpScale: 0.028,
      roughness: 0.72,
      metalness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const sidewalkMat = new THREE.MeshStandardMaterial({
      color: 0xd6cfc2,
      bumpMap: stoneBumpTex,
      bumpScale: 0.015,
      roughness: 0.82,
      metalness: 0.03,
    });

    const addAsphaltRoad = (
      x: number,
      z: number,
      w: number,
      l: number,
      horizontal: boolean
    ) => {
      const curb = new THREE.Mesh(
        new THREE.BoxGeometry(w + (horizontal ? 0 : 1.6), 0.07, l + (horizontal ? 1.6 : 0)),
        sidewalkMat
      );
      curb.position.set(x, 0.035, z);
      curb.receiveShadow = true;
      scene.add(curb);

      const tarmac = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.09, l),
        horizontal ? roadEWMat : roadNSMat
      );
      tarmac.position.set(x, 0.045, z);
      tarmac.receiveShadow = true;
      scene.add(tarmac);
    };

    // Main Vrindavan Streets
    addAsphaltRoad(-6, 0, 4.6, 86, false); // West Parikrama Road (N-S)
    addAsphaltRoad(30, 0, 4.8, 86, false); // East Colony Main Road (N-S)
    addAsphaltRoad(18, 2.5, 56, 4.6, true); // Keli Kunj Main Road (E-W)
    addAsphaltRoad(18, -24, 54, 4.6, true); // North Colony Street (E-W)
    addAsphaltRoad(18, 26, 54, 4.6, true); // South Colony Street (E-W)

    // Animated Yamuna River (extending west x < -15)
    const waterUniforms = { uTime: { value: 0 } };
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x165578,
      roughness: 0.12,
      metalness: 0.74,
    });
    waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = waterUniforms.uTime;
      shader.vertexShader =
        `uniform float uTime;\n` +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           transformed.z += sin(transformed.x * 0.45 + uTime * 1.6) * 0.08 + cos(transformed.y * 0.35 + uTime * 1.2) * 0.06;`
        );
    };
    const riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(75, 180, 36, 48), waterMat);
    riverMesh.rotation.x = -Math.PI / 2;
    riverMesh.position.set(-54, -0.18, 0);
    riverMesh.receiveShadow = true;
    scene.add(riverMesh);

    // 7. Build Real 3D Structures: Radha Keli Kunj, Shri Radha Rani Mandir, Lotus Plaza Fountain, Yamuna Ghat, Gaushala, Palms, Houses, Shops & Lamps
    scene.add(createRadhaKeliKunj(mats, castShadow));
    const mandirBuilt = createRadhaRaniMandir(mats, castShadow);
    scene.add(mandirBuilt.group);
    const lotusFountain = createLotusFountainPlaza(mats, castShadow);
    lotusFountain.position.set(1.2, 0.08, -10);
    scene.add(lotusFountain);
    scene.add(createYamunaGhat(mats, castShadow));
    scene.add(createGaushala(mats, castShadow));

    // Decorative Sandstone Planters framing Keli Kunj & Shri Radha Rani Mandir Approaches
    [
      [6.2, -12.6],
      [6.2, -7.4],
      [RADHA_MANDIR_WORLD.x - 2.6, RADHA_MANDIR_WORLD.z - 6.3],
      [RADHA_MANDIR_WORLD.x + 2.6, RADHA_MANDIR_WORLD.z - 6.3],
      [-2.2, -6.5],
      [-2.2, -13.5],
    ].forEach(([px, pz]) => {
      const planter = createOrnamentalPlanter(mats, castShadow);
      planter.position.set(px, 0, pz);
      scene.add(planter);
    });

    // Surrounding Vrindavan Residential Houses & Havelis where local residents live
    const houseConfigs: {
      x: number;
      z: number;
      rotY: number;
      wallColor: number;
      trimColor: number;
      floors: 1 | 2;
      w?: number;
      d?: number;
    }[] = [
      // North Colony facing South Road (z = -24)
      { x: 2, z: -31.5, rotY: 0, wallColor: 0xfef3c7, trimColor: 0xb45309, floors: 2 },
      { x: 11, z: -31.5, rotY: 0, wallColor: 0xfde68a, trimColor: 0x9a3412, floors: 1 },
      { x: 20, z: -32, rotY: 0, wallColor: 0xf5ebd6, trimColor: 0xa16207, floors: 2, w: 7.4 },
      { x: 38.5, z: -31.5, rotY: 0, wallColor: 0xfecaca, trimColor: 0x991b1b, floors: 2 },
      // East Residential Mohalla facing East Road (x = 30)
      { x: 37.5, z: -15.5, rotY: -Math.PI / 2, wallColor: 0xfef3c7, trimColor: 0x9a3412, floors: 2 },
      { x: 37.5, z: -5.5, rotY: -Math.PI / 2, wallColor: 0xe2e8f0, trimColor: 0x334155, floors: 2, w: 7.2 },
      { x: 37.5, z: 9.5, rotY: -Math.PI / 2, wallColor: 0xfde68a, trimColor: 0xb45309, floors: 1 },
      { x: 37.5, z: 18.5, rotY: -Math.PI / 2, wallColor: 0xf5ebd6, trimColor: 0x991b1b, floors: 2 },
      // South Colony facing North Road (z = 26)
      { x: 2, z: 33.5, rotY: Math.PI, wallColor: 0xf5ebd6, trimColor: 0x9a3412, floors: 2 },
      { x: 11, z: 33.5, rotY: Math.PI, wallColor: 0xfef3c7, trimColor: 0xa16207, floors: 1 },
      { x: 21, z: 34, rotY: Math.PI, wallColor: 0xfecdd3, trimColor: 0x9f1239, floors: 2, w: 7.2 },
      { x: 38, z: 33.5, rotY: Math.PI, wallColor: 0xfde68a, trimColor: 0xb45309, floors: 2 },
    ];
    houseConfigs.forEach((h) => {
      const mesh = createVrindavanHouse(
        { wallColor: h.wallColor, trimColor: h.trimColor, floors: h.floors, width: h.w, depth: h.d },
        mats,
        castShadow
      );
      mesh.position.set(h.x, 0, h.z);
      mesh.rotation.y = h.rotY;
      scene.add(mesh);
    });

    // Local Vrindavan Flower, Prasad & Tea Shops along the Roads
    const shops: [number, number, number, number][] = [
      [-1, -20.5, Math.PI, 0xf97316],
      [24, 6.2, Math.PI, 0xdc2626],
      [35.2, 2.5, -Math.PI / 2, 0xeab308],
      [-1.5, 22, 0, 0x0284c7],
    ];
    shops.forEach(([sx, sz, rotY, col]) => {
      const stall = createLocalShopStall(col, mats, castShadow);
      stall.position.set(sx, 0, sz);
      stall.rotation.y = rotY;
      scene.add(stall);
    });

    // Roadside Street Lamps
    const lampCoords: [number, number, number][] = [
      [-8.8, -16, 0],
      [-8.8, 0, 0],
      [-8.8, 16, 0],
      [27.2, -16, 0],
      [27.2, -2, 0],
      [27.2, 12, 0],
      [27.2, 22, 0],
      [8, -21.2, Math.PI / 2],
      [22, -21.2, Math.PI / 2],
      [8, 23.2, -Math.PI / 2],
      [22, 23.2, -Math.PI / 2],
    ];
    lampCoords.forEach(([lx, lz, rotY]) => {
      const lamp = createStreetLamp(mats, castShadow);
      lamp.position.set(lx, 0, lz);
      lamp.rotation.y = rotY;
      scene.add(lamp);
    });

    // Parked Indian E-Rickshaws beside Vrindavan Colony Roads
    const rick1 = createAutoRickshaw(0x16a34a, mats, castShadow);
    rick1.position.set(27.3, 0, 5.8);
    rick1.rotation.y = 0;
    const rick2 = createAutoRickshaw(0x2563eb, mats, castShadow);
    rick2.position.set(-3.4, 0, 12.5);
    rick2.rotation.y = Math.PI;
    scene.add(rick1, rick2);

    const palmSpots: [number, number, number][] = [
      [-6.5, -18.5, 1.1],
      [-6.5, -1.5, 1.05],
      [6.2, -19.5, 1.15],
      [6.2, -0.5, 1.1],
      [25.5, -18, 1.2],
      [25.5, -2, 1.15],
      [33.5, -21, 1.1],
      [33.5, 22, 1.15],
    ];
    palmSpots.forEach(([px, pz, sc]) => {
      const palm = createPalmTree(mats, sc, castShadow);
      palm.position.set(px, 0, pz);
      scene.add(palm);
    });

    const treeSpots: [number, number, number][] = [
      [-6, -18, 1.15],
      [4, -22, 1.25],
      [-7, 16, 1.1],
      [5, 22, 1.2],
      [29, -18, 1.3],
      [30, 4, 1.15],
      [29, 24, 1.25],
      [-8, -28, 1.3],
      [-8, 28, 1.3],
      [14, -26, 1.2],
      [16, 26, 1.15],
      [-2, 8, 0.95],
      [-6, -4, 0.9],
    ];
    treeSpots.forEach(([tx, tz, sc]) => {
      const tree = createKadambaTree(mats, sc, castShadow);
      tree.position.set(tx, 0, tz);
      scene.add(tree);
    });

    // 8. Premanand Ji Maharaj 3D Hero Character
    const maharajRig: AnimatedMaharajRig = createMaharajJiModel(mats, castShadow);
    maharajRig.group.position.copy(simRef.current.playerPos);
    scene.add(maharajRig.group);

    // Click-to-walk target indicator ring
    const targetMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.5, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      })
    );
    targetMarker.rotation.x = -Math.PI / 2;
    targetMarker.position.y = 0.04;
    targetMarker.visible = false;
    scene.add(targetMarker);

    // 9. Real 3D Seekers + Invisible Raycast Proxy Cylinders
    const FEMALE_SEEKER_SET = new Set([
      'seeker-meera',
      'seeker-kaveri',
      'seeker-lakshmi',
      'seeker-pratibha',
      'seeker-jayshree',
    ]);
    const interactiveProxies: THREE.Mesh[] = [];
    const seekerRigs: { scenario: SeekerScenario; rig: AnimatedSeekerRig }[] =
      SEEKER_SCENARIOS.map((s, idx) => {
        const rig = createSeekerModel(
          idx,
          mats,
          castShadow,
          FEMALE_SEEKER_SET.has(s.id) ? 'female' : 'male'
        );
        const yFloor = s.x >= 7.0 && s.x <= 25.0 && s.z <= -2 && s.z >= -18 ? 0.48 : 0; // Inside Keli Kunj raised plinth
        rig.group.position.set(s.x, yFloor, s.z);
        scene.add(rig.group);

        const proxy = new THREE.Mesh(
          new THREE.CylinderGeometry(0.7, 0.7, 2.0, 8),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        proxy.position.set(s.x, yFloor + 1.0, s.z);
        proxy.userData = { kind: 'SEEKER', seeker: s };
        scene.add(proxy);
        interactiveProxies.push(proxy);
        return { scenario: s, rig };
      });

    // 10. Seva Landmarks & Interactive Asan + Visiting Darbar Devotee
    SEVA_SPOTS.forEach((sv) => {
      const landmark = createSevaLandmark(sv.type, mats, castShadow);
      const yFloor = sv.id === 'seva-tulsi-altar' ? 0.46 : 0;
      landmark.position.set(sv.x, yFloor, sv.z);
      if (sv.id !== 'seva-tulsi-altar') {
        scene.add(landmark);
      }

      const proxy = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 2.0, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      proxy.position.set(sv.x, yFloor + 1.0, sv.z);
      proxy.userData = { kind: 'SEVA', seva: sv };
      scene.add(proxy);
      interactiveProxies.push(proxy);
    });

    // Interactive Asan Proxy inside Radha Keli Kunj
    const asanProxy = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 2.0, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    asanProxy.position.set(KELI_KUNJ_ASAN_WORLD.x, 1.3, KELI_KUNJ_ASAN_WORLD.z);
    asanProxy.userData = { kind: 'ASAN' };
    scene.add(asanProxy);
    interactiveProxies.push(asanProxy);

    // Visiting Devotee who walks up to the Asan to ask Premanand Ji questions
    const visitingRig = createSeekerModel(0, mats, castShadow);
    visitingRig.group.position.copy(simRef.current.visitorPos);
    scene.add(visitingRig.group);

    const visitingProxy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.75, 2.0, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    visitingProxy.position.set(
      simRef.current.visitorPos.x,
      1.4,
      simRef.current.visitorPos.z
    );
    visitingProxy.userData = { kind: 'VISITING_DEVOTEE' };
    scene.add(visitingProxy);
    interactiveProxies.push(visitingProxy);

    // Living Walking Townspeople Strolling Along Vrindavan Colony Roads
    interface TownWalker {
      rig: AnimatedSeekerRig;
      x1: number;
      z1: number;
      x2: number;
      z2: number;
      t: number;
      dir: 1 | -1;
      speed: number;
      phase: number;
    }
    const walkerDefs: [number, number, number, number, number, number][] = [
      [1, -24, 27, -24, 0, 1.65],
      [28.6, -20, 28.6, 20, 1, 1.55],
      [31.4, 22, 31.4, -18, 2, 1.7],
      [0, 26, 26, 26, 3, 1.5],
      [-4.6, -20, -4.6, 20, 4, 1.6],
      [-7.2, 18, -7.2, -18, 5, 1.45],
      [2, 2.5, 25, 2.5, 6, 1.75],
      [35, -26, 5, -26, 7, 1.4],
    ];
    const townspeople: TownWalker[] = walkerDefs.map(([x1, z1, x2, z2, idx, speed]) => {
      const rig = createSeekerModel(idx, mats, castShadow);
      if (rig.haloRing) rig.haloRing.visible = false;
      rig.group.position.set(x1, 0.05, z1);
      scene.add(rig.group);
      return {
        rig,
        x1,
        z1,
        x2,
        z2,
        t: (idx * 0.19) % 1,
        dir: idx % 2 === 0 ? 1 : -1,
        speed,
        phase: idx * 1.1,
      };
    });

    // Devotees Continuously Arriving into Radha Keli Kunj Courtyard for Darshan
    interface KeliArriver {
      rig: AnimatedSeekerRig;
      waypoints: [number, number][];
      wpIndex: number;
      posX: number;
      posZ: number;
      speed: number;
      waitTimer: number;
      phase: number;
    }
    const arriverTemplates: { standX: number; standZ: number; startX: number; startZ: number; speed: number; gender: 'male' | 'female' }[] = [
      { startX: -3.5, startZ: 2.5, standX: 10.6, standZ: -11.4, speed: 1.9, gender: 'male' },
      { startX: -6.0, startZ: -14.0, standX: 12.2, standZ: -8.6, speed: 1.75, gender: 'female' },
      { startX: 3.5, startZ: 2.5, standX: 9.8, standZ: -9.2, speed: 1.85, gender: 'male' },
      { startX: -4.5, startZ: -18.5, standX: 11.4, standZ: -11.8, speed: 1.7, gender: 'female' },
      { startX: 1.5, startZ: 10.0, standX: 12.6, standZ: -11.0, speed: 1.8, gender: 'male' },
      { startX: -6.2, startZ: 4.5, standX: 10.2, standZ: -7.8, speed: 1.95, gender: 'female' },
    ];
    const keliArrivers: KeliArriver[] = arriverTemplates.map((cfg, idx) => {
      const rig = createSeekerModel(idx, mats, castShadow, cfg.gender);
      if (rig.haloRing) rig.haloRing.visible = false;
      const waypoints: [number, number][] = [
        [cfg.startX, cfg.startZ],
        [4.8, -10.0], // Approach Torana Gate
        [7.6, -10.0], // Climb steps into Keli Kunj
        [cfg.standX, cfg.standZ], // Stand inside Keli Kunj courtyard
        [7.6, -10.2], // Step out toward gate
        [4.2, -9.6], // Exit to Parikrama
      ];
      const startWp = idx % waypoints.length;
      const [sx, sz] = waypoints[startWp];
      const floorY = sx >= 7.2 && sz <= -2 && sz >= -18 ? 0.48 : 0.04;
      rig.group.position.set(sx, floorY, sz);
      scene.add(rig.group);
      return {
        rig,
        waypoints,
        wpIndex: (startWp + 1) % waypoints.length,
        posX: sx,
        posZ: sz,
        speed: cfg.speed,
        waitTimer: idx % 3 === 0 ? 1.5 : 0,
        phase: idx * 0.9,
      };
    });

    // 11. Collectible Tulsi Beads & Lotus Petals
    const beadSpots: [number, number, 'LOTUS_PETAL' | 'TULSI_BEAD'][] = [
      [-9, -6, 'LOTUS_PETAL'],
      [-8, 6, 'TULSI_BEAD'],
      [-2, -11, 'TULSI_BEAD'],
      [-2, 10, 'LOTUS_PETAL'],
      [4, -5, 'TULSI_BEAD'],
      [6, 5, 'LOTUS_PETAL'],
      [11, -12, 'TULSI_BEAD'],
      [14, 9, 'LOTUS_PETAL'],
      [2, 18, 'TULSI_BEAD'],
      [12, 17, 'LOTUS_PETAL'],
    ];
    const beads3D: Bead3D[] = beadSpots.map(([bx, bz, kind], idx) => {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 1),
        new THREE.MeshStandardMaterial({
          color: kind === 'TULSI_BEAD' ? 0xd97706 : 0xec4899,
          emissive: kind === 'TULSI_BEAD' ? 0x78350f : 0x831843,
          emissiveIntensity: 0.45,
          roughness: 0.35,
        })
      );
      mesh.position.set(bx, 0.65, bz);
      scene.add(mesh);
      return { id: `b3d-${idx}`, kind, mesh, collected: false, phaseOffset: idx * 0.7 };
    });

    // 12. Inner Obstacles (Swirling Krodh / Lobh / Ego Clusters)
    const obstacleDefs = [
      { id: 'o1', label: 'Krodh (Anger)', x: -6, z: 3, vx: 1.4, vz: -1.1, color: 0xb91c1c },
      { id: 'o2', label: 'Lobh (Greed)', x: 24, z: 18, vx: -1.2, vz: 1.0, color: 0x92400e },
      { id: 'o3', label: 'Ahamkara (Ego)', x: 8, z: -16, vx: 1.1, vz: 1.2, color: 0x6b21a8 },
      { id: 'o4', label: 'Alasya (Sloth)', x: -5, z: -13, vx: -1.0, vz: 1.3, color: 0x475569 },
    ];
    const obstacles3D: Obstacle3D[] = obstacleDefs.map((o) => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({
          color: o.color,
          emissive: o.color,
          emissiveIntensity: 0.5,
          roughness: 0.4,
        })
      );
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.05, 8, 20),
        new THREE.MeshBasicMaterial({ color: 0xfca5a5, transparent: true, opacity: 0.65 })
      );
      ring.rotation.x = Math.PI / 2;
      g.add(core, ring);
      g.position.set(o.x, 0.85, o.z);
      scene.add(g);
      return {
        id: o.id,
        label: o.label,
        mesh: g,
        vx: o.vx,
        vz: o.vz,
        active: true,
        respawnTimer: 0,
      };
    });

    // 13. Expanding 3D Golden Lotus Naam Jap Waves
    const lotusWaves: LotusWave3D[] = [];
    const waveGeo = new THREE.RingGeometry(0.5, 0.85, 36);

    simRef.current.spawnChantWave = () => {
      const waveMat = new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      });
      const wave = new THREE.Mesh(waveGeo, waveMat);
      wave.rotation.x = -Math.PI / 2;
      wave.position.set(simRef.current.playerPos.x, 0.12, simRef.current.playerPos.z);
      scene.add(wave);
      lotusWaves.push({ mesh: wave, age: 0, maxAge: 0.95 });

      // Dissolve nearby inner obstacles within 6.5m
      obstacles3D.forEach((obs) => {
        if (!obs.active) return;
        const dist = Math.hypot(
          obs.mesh.position.x - simRef.current.playerPos.x,
          obs.mesh.position.z - simRef.current.playerPos.z
        );
        if (dist <= 6.5) {
          obs.active = false;
          obs.mesh.visible = false;
          obs.respawnTimer = 18;
          propsRef.current.onDissolveObstacle(obs.label);
        }
      });
    };

    simRef.current.triggerProximityInteract = () => {
      if (!propsRef.current.isPlaying) return;
      const px = simRef.current.playerPos.x;
      const pz = simRef.current.playerPos.z;

      if (propsRef.current.isSeatedOnAsan) {
        propsRef.current.onInteractVisitingDevotee();
        return;
      }

      // Check visiting devotee at Darbar
      const vDist = Math.hypot(
        simRef.current.visitorPos.x - px,
        simRef.current.visitorPos.z - pz
      );
      if (vDist < INTERACT_RADIUS_3D) {
        propsRef.current.onInteractVisitingDevotee();
        return;
      }

      let bestSeeker: SeekerScenario | null = null;
      let bestDist = INTERACT_RADIUS_3D;
      for (const s of SEEKER_SCENARIOS) {
        const d = Math.hypot(s.x - px, s.z - pz);
        if (d < bestDist) {
          bestDist = d;
          bestSeeker = s;
        }
      }
      if (bestSeeker) {
        propsRef.current.onInteractSeeker(bestSeeker);
        return;
      }

      let bestSeva: SevaSpot | null = null;
      bestDist = INTERACT_RADIUS_3D;
      for (const sv of SEVA_SPOTS) {
        const d = Math.hypot(sv.x - px, sv.z - pz);
        if (d < bestDist) {
          bestDist = d;
          bestSeva = sv;
        }
      }
      if (bestSeva) {
        propsRef.current.onInteractSeva(bestSeva);
        return;
      }

      const asanDist = Math.hypot(KELI_KUNJ_ASAN_WORLD.x - px, KELI_KUNJ_ASAN_WORLD.z - pz);
      if (asanDist < INTERACT_RADIUS_3D + 0.8) {
        propsRef.current.onSitAtAsan();
      }
    };

    // Raycast Pointer Click-to-Walk / Interact
    const raycaster = new THREE.Raycaster();
    let pointerDownX = 0;
    let pointerDownY = 0;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!propsRef.current.isPlaying || e.button !== 0) return;
      if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 7) return;

      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(interactiveProxies, false);
      if (hits.length > 0) {
        const data = hits[0].object.userData;
        if (data.kind === 'ASAN') {
          const dist = Math.hypot(
            KELI_KUNJ_ASAN_WORLD.x - simRef.current.playerPos.x,
            KELI_KUNJ_ASAN_WORLD.z - simRef.current.playerPos.z
          );
          if (dist < 2.8) {
            propsRef.current.onSitAtAsan();
          } else {
            if (propsRef.current.isSeatedOnAsan) propsRef.current.onStandUp();
            simRef.current.moveTarget = new THREE.Vector3(
              KELI_KUNJ_ASAN_WORLD.x - 1.2,
              0,
              KELI_KUNJ_ASAN_WORLD.z
            );
            simRef.current.pendingAction = { kind: 'ASAN' };
          }
          return;
        }
        if (data.kind === 'VISITING_DEVOTEE') {
          if (propsRef.current.isSeatedOnAsan) {
            propsRef.current.onInteractVisitingDevotee();
          } else {
            const dist = Math.hypot(
              simRef.current.visitorPos.x - simRef.current.playerPos.x,
              simRef.current.visitorPos.z - simRef.current.playerPos.z
            );
            if (dist < INTERACT_RADIUS_3D) {
              propsRef.current.onInteractVisitingDevotee();
            } else {
              simRef.current.moveTarget = new THREE.Vector3(
                simRef.current.visitorPos.x - 1.1,
                0,
                simRef.current.visitorPos.z + 0.8
              );
              simRef.current.pendingAction = { kind: 'VISITING_DEVOTEE' };
            }
          }
          return;
        }
        if (data.kind === 'SEEKER') {
          if (propsRef.current.isSeatedOnAsan) propsRef.current.onStandUp();
          const s = data.seeker as SeekerScenario;
          const dist = Math.hypot(
            s.x - simRef.current.playerPos.x,
            s.z - simRef.current.playerPos.z
          );
          if (dist < INTERACT_RADIUS_3D) {
            propsRef.current.onInteractSeeker(s);
          } else {
            simRef.current.moveTarget = new THREE.Vector3(s.x - 1.2, 0, s.z + 1.0);
            simRef.current.pendingAction = { kind: 'SEEKER', seeker: s };
          }
          return;
        }
        if (data.kind === 'SEVA') {
          if (propsRef.current.isSeatedOnAsan) propsRef.current.onStandUp();
          const sv = data.seva as SevaSpot;
          const dist = Math.hypot(
            sv.x - simRef.current.playerPos.x,
            sv.z - simRef.current.playerPos.z
          );
          if (dist < INTERACT_RADIUS_3D) {
            propsRef.current.onInteractSeva(sv);
          } else {
            simRef.current.moveTarget = new THREE.Vector3(sv.x - 1.1, 0, sv.z + 1.1);
            simRef.current.pendingAction = { kind: 'SEVA', seva: sv };
          }
          return;
        }
      }

      if (raycaster.ray.intersectPlane(_groundPlane, _planeHit)) {
        if (propsRef.current.isSeatedOnAsan) propsRef.current.onStandUp();
        const clampedX = Math.max(-11.5, Math.min(42, _planeHit.x));
        const clampedZ = Math.max(-40, Math.min(40, _planeHit.z));
        simRef.current.pendingAction = null;
        simRef.current.moveTarget = new THREE.Vector3(clampedX, 0, clampedZ);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Pre-warm shaders once on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Resize listener
    const onResize = () => {
      if (!container) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // 14. Main 3D Game Loop (afterDraw pacing for Software WebGL, rAF for GPU)
    let frameId = 0;
    let disposed = false;
    let nearbyKey = '';
    let prevInRadhaMandir = false;
    const clock = new THREE.Clock();

    simRef.current.triggerJump = () => {
      if (!propsRef.current.isPlaying || propsRef.current.isSeatedOnAsan) return;
      if (simRef.current.jumpOffset <= 0.05) {
        simRef.current.jumpVel = 8.4;
      }
    };

    const PHASE_ATMOSPHERE: Record<
      TimePhase,
      { sky: number; sunColor: number; sunInt: number; sunY: number }
    > = {
      BRAHMAMUHURTA: { sky: 0x87b7e0, sunColor: 0xffe8c2, sunInt: 2.35, sunY: 24 },
      PRATAH_SEVA: { sky: 0x90c2eb, sunColor: 0xfff0d1, sunInt: 2.5, sunY: 28 },
      SATSANG_SABHA: { sky: 0x93c5fd, sunColor: 0xfff6e5, sunInt: 2.65, sunY: 32 },
      SANDHYA_AARTI: { sky: 0xe39e74, sunColor: 0xffbf75, sunInt: 2.25, sunY: 18 },
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(0.06, clock.getDelta());
      const elapsed = clock.elapsedTime;
      waterUniforms.uTime.value = elapsed;

      const {
        isPlaying: playing,
        timePhase: phase,
        cameraMode: camMode,
        isRunning: runningToggle,
        isSeatedOnAsan: seatedOnAsan,
        dpadInputRef: dpadRef,
        joystickRef: joyRef,
        camNudgeRef: camNudge,
        minimapRef: miniRef,
        guidedSeekerIds: guidedIds,
        sevaCooldowns: cooldowns,
      } = propsRef.current;

      // Smoothly transition atmosphere & fog color
      const atmo = PHASE_ATMOSPHERE[phase];
      _skyTarget.setHex(atmo.sky);
      (scene.background as THREE.Color).lerp(_skyTarget, Math.min(1, dt * 1.5));
      fog.color.copy(scene.background as THREE.Color);
      _sunColorTarget.setHex(atmo.sunColor);
      sunLight.color.lerp(_sunColorTarget, Math.min(1, dt * 1.5));
      sunLight.intensity = THREE.MathUtils.damp(sunLight.intensity, atmo.sunInt, 2.0, dt);
      sunLight.position.y = THREE.MathUtils.damp(sunLight.position.y, atmo.sunY, 2.0, dt);

      const sim = simRef.current;

      if (playing) {
        if (sim.invulnTimer > 0) sim.invulnTimer = Math.max(0, sim.invulnTimer - dt);

        // Camera-relative movement direction (Keyboard + D-Pad + 360° Analog Joystick)
        let inputForward = -joyRef.current.y;
        let inputRight = joyRef.current.x;
        if (sim.keys['w'] || sim.keys['arrowup'] || dpadRef.current.UP) inputForward += 1;
        if (sim.keys['s'] || sim.keys['arrowdown'] || dpadRef.current.DOWN) inputForward -= 1;
        if (sim.keys['d'] || sim.keys['arrowright'] || dpadRef.current.RIGHT) inputRight += 1;
        if (sim.keys['a'] || sim.keys['arrowleft'] || dpadRef.current.LEFT) inputRight -= 1;

        const hasMoveInput = Math.hypot(inputForward, inputRight) > 0.08;
        if (hasMoveInput && seatedOnAsan) {
          propsRef.current.onStandUp();
        }

        const isSprinting = runningToggle || !!sim.keys['shift'];
        const currentSpeed = isSprinting ? RUN_SPEED : WALK_SPEED;
        let moving = false;

        if (!seatedOnAsan) {
          if (hasMoveInput) {
            sim.moveTarget = null;
            sim.pendingAction = null;
            camera.getWorldDirection(_vec3);
            _vec3.y = 0;
            if (_vec3.lengthSq() < 0.001) _vec3.set(1, 0, 0);
            _vec3.normalize();
            _vec3B.set(-_vec3.z, 0, _vec3.x);

            const moveX = _vec3.x * inputForward + _vec3B.x * inputRight;
            const moveZ = _vec3.z * inputForward + _vec3B.z * inputRight;
            const mag = Math.min(1, Math.hypot(inputForward, inputRight));
            const len = Math.hypot(moveX, moveZ) || 1;
            const nx = moveX / len;
            const nz = moveZ / len;

            sim.playerPos.x += nx * currentSpeed * mag * dt;
            sim.playerPos.z += nz * currentSpeed * mag * dt;
            sim.playerYaw = Math.atan2(nx, nz);
            moving = true;
            targetMarker.visible = false;
          } else if (sim.moveTarget) {
            const dx = sim.moveTarget.x - sim.playerPos.x;
            const dz = sim.moveTarget.z - sim.playerPos.z;
            const dist = Math.hypot(dx, dz);
            if (dist > 0.35) {
              const nx = dx / dist;
              const nz = dz / dist;
              sim.playerPos.x += nx * currentSpeed * dt;
              sim.playerPos.z += nz * currentSpeed * dt;
              sim.playerYaw = Math.atan2(nx, nz);
              moving = true;
              targetMarker.visible = true;
              targetMarker.position.set(sim.moveTarget.x, 0.05, sim.moveTarget.z);
            } else {
              sim.moveTarget = null;
              targetMarker.visible = false;
              if (sim.pendingAction) {
                const act = sim.pendingAction;
                sim.pendingAction = null;
                if (act.kind === 'ASAN') {
                  propsRef.current.onSitAtAsan();
                } else if (act.kind === 'VISITING_DEVOTEE') {
                  propsRef.current.onInteractVisitingDevotee();
                } else if (act.kind === 'SEEKER') {
                  propsRef.current.onInteractSeeker(act.seeker);
                } else {
                  propsRef.current.onInteractSeva(act.seva);
                }
              }
            }
          }

          sim.playerPos.x = Math.max(-11.5, Math.min(42, sim.playerPos.x));
          sim.playerPos.z = Math.max(-40, Math.min(40, sim.playerPos.z));

          const onKeliKunjPlinth =
            sim.playerPos.x > 7.2 &&
            sim.playerPos.x < 24.8 &&
            sim.playerPos.z > -17.6 &&
            sim.playerPos.z < -2.4;
          const onRadhaMandirPlinth =
            Math.hypot(
              sim.playerPos.x - RADHA_MANDIR_WORLD.x,
              sim.playerPos.z - RADHA_MANDIR_WORLD.z
            ) < RADHA_MANDIR_WORLD.enterRadius;
          const targetY = onKeliKunjPlinth || onRadhaMandirPlinth ? 0.48 : 0;
          const baseGroundY = THREE.MathUtils.damp(sim.playerPos.y - sim.jumpOffset, targetY, 12, dt);

          // 3D Jump physics
          if (sim.jumpVel !== 0 || sim.jumpOffset > 0) {
            sim.jumpOffset += sim.jumpVel * dt;
            sim.jumpVel -= 22 * dt;
            if (sim.jumpOffset <= 0) {
              sim.jumpOffset = 0;
              sim.jumpVel = 0;
            }
          }
          sim.playerPos.y = baseGroundY + sim.jumpOffset;
        } else {
          // Smoothly settle onto Premanand Ji Maharaj's Yellow Asan facing devotees (-X)
          sim.moveTarget = null;
          sim.jumpOffset = 0;
          sim.jumpVel = 0;
          targetMarker.visible = false;
          sim.playerPos.x = THREE.MathUtils.damp(sim.playerPos.x, KELI_KUNJ_ASAN_WORLD.x, 9, dt);
          sim.playerPos.y = THREE.MathUtils.damp(sim.playerPos.y, KELI_KUNJ_ASAN_WORLD.y, 9, dt);
          sim.playerPos.z = THREE.MathUtils.damp(sim.playerPos.z, KELI_KUNJ_ASAN_WORLD.z, 9, dt);
          sim.playerYaw = KELI_KUNJ_ASAN_WORLD.yaw;
        }

        const inRadhaMandirNow =
          !seatedOnAsan &&
          Math.hypot(
            sim.playerPos.x - RADHA_MANDIR_WORLD.x,
            sim.playerPos.z - RADHA_MANDIR_WORLD.z
          ) < RADHA_MANDIR_WORLD.enterRadius;
        if (inRadhaMandirNow !== prevInRadhaMandir) {
          prevInRadhaMandir = inRadhaMandirNow;
          propsRef.current.onRadhaMandirPresenceChange(inRadhaMandirNow);
        }

        // Animate Mandir Dhwaja Flag & Warm Oil Lamp Glow
        mandirBuilt.flagMesh.rotation.y = Math.sin(elapsed * 3.1) * 0.18;
        mandirBuilt.altarLight.intensity = 4.0 + Math.sin(elapsed * 5.2) * 0.28;

        // Pose switching: Seated Padmasana vs Standing Walk / Run / Jump / Temple Chanting
        maharajRig.dhotiBase.visible = !seatedOnAsan;
        maharajRig.leftLeg.visible = !seatedOnAsan;
        maharajRig.rightLeg.visible = !seatedOnAsan;
        maharajRig.seatedBase.visible = seatedOnAsan;

        if (seatedOnAsan) {
          maharajRig.upperBody.position.y = THREE.MathUtils.damp(
            maharajRig.upperBody.position.y,
            -0.6,
            10,
            dt
          );
          maharajRig.upperBody.rotation.x = THREE.MathUtils.damp(
            maharajRig.upperBody.rotation.x,
            0.03 + Math.sin(elapsed * 1.8) * 0.015,
            8,
            dt
          );
          maharajRig.leftArm.rotation.set(-0.62, 0, 0.25);
          maharajRig.rightArm.rotation.set(-0.62, 0, -0.25);
        } else {
          maharajRig.upperBody.position.y = THREE.MathUtils.damp(
            maharajRig.upperBody.position.y,
            0,
            10,
            dt
          );
          if (sim.jumpOffset > 0.1) {
            maharajRig.leftLeg.rotation.x = 0.45;
            maharajRig.rightLeg.rotation.x = -0.35;
            maharajRig.leftArm.rotation.set(-0.55, 0, 0.25);
            maharajRig.rightArm.rotation.set(-0.55, 0, -0.25);
          } else if (moving) {
            const freq = isSprinting ? 14.5 : 8.5;
            const amp = isSprinting ? 0.68 : 0.45;
            sim.walkCycle += dt * freq;
            const swing = Math.sin(sim.walkCycle) * amp;
            maharajRig.leftLeg.rotation.x = swing;
            maharajRig.rightLeg.rotation.x = -swing;
            maharajRig.leftArm.rotation.set(-swing * 0.65, 0, 0);
            maharajRig.rightArm.rotation.set(swing * 0.45, 0, 0);
            maharajRig.upperBody.rotation.x = THREE.MathUtils.damp(
              maharajRig.upperBody.rotation.x,
              isSprinting ? 0.14 : 0.04,
              8,
              dt
            );
          } else if (inRadhaMandirNow) {
            // Peaceful continuous Gomukhi Naam Jap stance inside Shri Radha Rani Mandir
            maharajRig.leftLeg.rotation.x = THREE.MathUtils.damp(maharajRig.leftLeg.rotation.x, 0, 10, dt);
            maharajRig.rightLeg.rotation.x = THREE.MathUtils.damp(maharajRig.rightLeg.rotation.x, 0, 10, dt);
            maharajRig.leftArm.rotation.x = THREE.MathUtils.damp(maharajRig.leftArm.rotation.x, -0.65, 8, dt);
            maharajRig.leftArm.rotation.z = THREE.MathUtils.damp(maharajRig.leftArm.rotation.z, 0.28, 8, dt);
            maharajRig.rightArm.rotation.x = -0.78 + Math.sin(elapsed * 5.2) * 0.07;
            maharajRig.rightArm.rotation.z = THREE.MathUtils.damp(maharajRig.rightArm.rotation.z, -0.24, 8, dt);
            maharajRig.upperBody.rotation.x = THREE.MathUtils.damp(
              maharajRig.upperBody.rotation.x,
              0.04 + Math.sin(elapsed * 2.4) * 0.02,
              8,
              dt
            );
          } else {
            maharajRig.leftLeg.rotation.x = THREE.MathUtils.damp(maharajRig.leftLeg.rotation.x, 0, 10, dt);
            maharajRig.rightLeg.rotation.x = THREE.MathUtils.damp(maharajRig.rightLeg.rotation.x, 0, 10, dt);
            maharajRig.leftArm.rotation.x = THREE.MathUtils.damp(maharajRig.leftArm.rotation.x, 0, 10, dt);
            maharajRig.rightArm.rotation.x = THREE.MathUtils.damp(maharajRig.rightArm.rotation.x, 0, 10, dt);
            maharajRig.leftArm.rotation.z = THREE.MathUtils.damp(maharajRig.leftArm.rotation.z, 0, 10, dt);
            maharajRig.rightArm.rotation.z = THREE.MathUtils.damp(maharajRig.rightArm.rotation.z, 0, 10, dt);
            maharajRig.upperBody.rotation.x = THREE.MathUtils.damp(maharajRig.upperBody.rotation.x, 0, 8, dt);
          }
        }

        maharajRig.group.position.copy(sim.playerPos);
        maharajRig.group.rotation.y = sim.playerYaw;
        maharajRig.haloMesh.scale.setScalar(
          (inRadhaMandirNow ? 1.18 : 1) + Math.sin(elapsed * 2.5) * 0.05
        );

        // Visiting Devotee approaching the Asan: sits respectfully while listening, stands up when asking a question!
        const hasRemainingSeekers = guidedIds.length < SEEKER_SCENARIOS.length;
        const targetVisitorX = seatedOnAsan ? 15.1 : 12.2;
        const targetVisitorZ = seatedOnAsan ? -10.0 : -8.5;
        const vDx = targetVisitorX - sim.visitorPos.x;
        const vDz = targetVisitorZ - sim.visitorPos.z;
        const vDist = Math.hypot(vDx, vDz);
        const visitorIsStandingToAsk = !seatedOnAsan || Boolean(propsRef.current.activeSeekerId);
        visitingRig.standingLegsGroup.visible = visitorIsStandingToAsk;
        visitingRig.seatedBase.visible = !visitorIsStandingToAsk;
        visitingRig.upperBody.position.y = THREE.MathUtils.damp(
          visitingRig.upperBody.position.y,
          visitorIsStandingToAsk ? 0 : -0.68,
          9,
          dt
        );

        if (vDist > 0.12) {
          const step = Math.min(vDist, 2.3 * dt);
          sim.visitorPos.x += (vDx / vDist) * step;
          sim.visitorPos.z += (vDz / vDist) * step;
          sim.visitorWalkCycle += dt * 7.0;
          const vSwing = Math.sin(sim.visitorWalkCycle) * 0.35;
          if (visitingRig.leftLeg) visitingRig.leftLeg.rotation.x = vSwing;
          if (visitingRig.rightLeg) visitingRig.rightLeg.rotation.x = -vSwing;
          visitingRig.group.rotation.y = Math.atan2(vDx, vDz);
        } else {
          if (visitingRig.leftLeg) visitingRig.leftLeg.rotation.x = 0;
          if (visitingRig.rightLeg) visitingRig.rightLeg.rotation.x = 0;
          // Face Maharaj Ji
          visitingRig.group.rotation.y = Math.atan2(
            sim.playerPos.x - sim.visitorPos.x,
            sim.playerPos.z - sim.visitorPos.z
          );
          // Gentle speaking head nod when standing to ask Maharaj Ji
          visitingRig.headGroup.rotation.x = propsRef.current.activeSeekerId
            ? Math.sin(elapsed * 5.2) * 0.08
            : 0;
        }
        visitingRig.group.position.copy(sim.visitorPos);
        visitingProxy.position.set(sim.visitorPos.x, 1.4, sim.visitorPos.z);
        if (visitingRig.haloRing) {
          visitingRig.haloRing.visible = hasRemainingSeekers;
        }

        // Collect Beads
        for (const b of beads3D) {
          if (b.collected) continue;
          b.mesh.position.y = 0.65 + Math.sin(elapsed * 2.4 + b.phaseOffset) * 0.14;
          b.mesh.rotation.y += dt * 1.4;
          if (
            !seatedOnAsan &&
            Math.hypot(
              b.mesh.position.x - sim.playerPos.x,
              b.mesh.position.z - sim.playerPos.z
            ) < 1.35
          ) {
            b.collected = true;
            b.mesh.visible = false;
            propsRef.current.onCollectBead(b.kind);
          }
        }

        // Update Inner Obstacles
        for (const obs of obstacles3D) {
          if (!obs.active) {
            obs.respawnTimer -= dt;
            if (obs.respawnTimer <= 0) {
              obs.active = true;
              obs.mesh.visible = true;
            }
            continue;
          }
          obs.mesh.position.x += obs.vx * dt;
          obs.mesh.position.z += obs.vz * dt;
          obs.mesh.rotation.y += dt * 2.2;
          if (obs.mesh.position.x < -10 || obs.mesh.position.x > 28) obs.vx *= -1;
          if (obs.mesh.position.z < -20 || obs.mesh.position.z > 22) obs.vz *= -1;
          if (
            Math.hypot(
              obs.mesh.position.x - RADHA_MANDIR_WORLD.x,
              obs.mesh.position.z - RADHA_MANDIR_WORLD.z
            ) < 6.0
          ) {
            obs.vx *= -1;
            obs.vz *= -1;
          }

          const dist = Math.hypot(
            obs.mesh.position.x - sim.playerPos.x,
            obs.mesh.position.z - sim.playerPos.z
          );
          if (!seatedOnAsan && !inRadhaMandirNow && dist < 1.15 && sim.invulnTimer <= 0) {
            sim.invulnTimer = 2.2;
            propsRef.current.onObstacleTouch(obs.label);
          }
        }

        // Update Seekers
        for (const { scenario, rig } of seekerRigs) {
          const isGuided = guidedIds.includes(scenario.id);
          if (rig.haloRing) {
            rig.haloRing.visible = !isGuided;
          }
          const dx = sim.playerPos.x - scenario.x;
          const dz = sim.playerPos.z - scenario.z;
          if (dx * dx + dz * dz < 64) {
            rig.group.rotation.y = Math.atan2(dx, dz);
          }
          rig.headGroup.rotation.x =
            propsRef.current.activeSeekerId === scenario.id
              ? Math.sin(elapsed * 5.2) * 0.09
              : 0;
        }

        // Update Devotees Continuously Arriving into Radha Keli Kunj
        for (const arr of keliArrivers) {
          if (arr.waitTimer > 0) {
            arr.waitTimer -= dt;
            if (arr.rig.leftLeg) arr.rig.leftLeg.rotation.x = 0;
            if (arr.rig.rightLeg) arr.rig.rightLeg.rotation.x = 0;
            // Face Maharaj Ji's Asan & gently bow in reverence while inside Keli Kunj
            arr.rig.group.rotation.y = Math.atan2(
              KELI_KUNJ_ASAN_WORLD.x - arr.posX,
              KELI_KUNJ_ASAN_WORLD.z - arr.posZ
            );
            arr.rig.upperBody.rotation.x = THREE.MathUtils.damp(
              arr.rig.upperBody.rotation.x,
              0.12,
              6,
              dt
            );
            continue;
          }
          arr.rig.upperBody.rotation.x = THREE.MathUtils.damp(
            arr.rig.upperBody.rotation.x,
            0,
            8,
            dt
          );
          const [tx, tz] = arr.waypoints[arr.wpIndex];
          const adx = tx - arr.posX;
          const adz = tz - arr.posZ;
          const adist = Math.hypot(adx, adz);
          if (adist < 0.16) {
            if (arr.wpIndex === 3) {
              arr.waitTimer = 5.5;
            }
            arr.wpIndex = (arr.wpIndex + 1) % arr.waypoints.length;
          } else {
            const step = Math.min(adist, arr.speed * dt);
            arr.posX += (adx / adist) * step;
            arr.posZ += (adz / adist) * step;
            arr.rig.group.rotation.y = Math.atan2(adx, adz);
            arr.phase += dt * 7.4;
            const swing = Math.sin(arr.phase) * 0.34;
            if (arr.rig.leftLeg) arr.rig.leftLeg.rotation.x = swing;
            if (arr.rig.rightLeg) arr.rig.rightLeg.rotation.x = -swing;
          }
          const onStairBlend =
            arr.posX >= 6.0 && arr.posX <= 7.6 && arr.posZ >= -13 && arr.posZ <= -7
              ? 0.04 + ((arr.posX - 6.0) / 1.6) * 0.44
              : arr.posX > 7.6 && arr.posZ <= -2 && arr.posZ >= -18
                ? 0.48
                : 0.04;
          arr.rig.group.position.set(arr.posX, onStairBlend, arr.posZ);
        }

        // Update Townspeople Strolling on Vrindavan Roads
        for (const tw of townspeople) {
          const segLen = Math.hypot(tw.x2 - tw.x1, tw.z2 - tw.z1) || 1;
          tw.t += ((tw.dir * tw.speed) / segLen) * dt;
          if (tw.t >= 1) {
            tw.t = 1;
            tw.dir = -1;
          } else if (tw.t <= 0) {
            tw.t = 0;
            tw.dir = 1;
          }
          const px = tw.x1 + (tw.x2 - tw.x1) * tw.t;
          const pz = tw.z1 + (tw.z2 - tw.z1) * tw.t;
          tw.rig.group.position.set(px, 0.05, pz);
          const fx = (tw.x2 - tw.x1) * tw.dir;
          const fz = (tw.z2 - tw.z1) * tw.dir;
          tw.rig.group.rotation.y = Math.atan2(fx, fz);
          tw.phase += dt * 7.2;
          const legSwing = Math.sin(tw.phase) * 0.36;
          if (tw.rig.leftLeg) tw.rig.leftLeg.rotation.x = legSwing;
          if (tw.rig.rightLeg) tw.rig.rightLeg.rotation.x = -legSwing;
        }

        // Check nearby interactive target
        let nextKey = '';
        let nextTarget:
          | { kind: 'SEEKER'; seeker: SeekerScenario }
          | { kind: 'SEVA'; seva: SevaSpot; cooldown: number }
          | { kind: 'ASAN' }
          | null = null;

        if (!seatedOnAsan) {
          const asanDist = Math.hypot(
            KELI_KUNJ_ASAN_WORLD.x - sim.playerPos.x,
            KELI_KUNJ_ASAN_WORLD.z - sim.playerPos.z
          );
          if (asanDist < 2.8) {
            nextKey = 'ASAN';
            nextTarget = { kind: 'ASAN' };
          }
        }

        if (!nextTarget) {
          let bestD = INTERACT_RADIUS_3D;
          for (const s of SEEKER_SCENARIOS) {
            const d = Math.hypot(s.x - sim.playerPos.x, s.z - sim.playerPos.z);
            if (d < bestD) {
              bestD = d;
              nextKey = `SEEKER:${s.id}`;
              nextTarget = { kind: 'SEEKER', seeker: s };
            }
          }
        }
        if (!nextTarget) {
          let bestD = INTERACT_RADIUS_3D;
          for (const sv of SEVA_SPOTS) {
            const d = Math.hypot(sv.x - sim.playerPos.x, sv.z - sim.playerPos.z);
            if (d < bestD) {
              bestD = d;
              const cd = Math.ceil(cooldowns[sv.id] || 0);
              nextKey = `SEVA:${sv.id}:${cd}`;
              nextTarget = { kind: 'SEVA', seva: sv, cooldown: cd };
            }
          }
        }
        if (nextKey !== nearbyKey) {
          nearbyKey = nextKey;
          propsRef.current.onNearbyTargetChange(nextTarget);
        }
      }

      // Animate expanding Lotus Waves
      for (let i = lotusWaves.length - 1; i >= 0; i--) {
        const w = lotusWaves[i];
        w.age += dt;
        const t = w.age / w.maxAge;
        if (t >= 1) {
          scene.remove(w.mesh);
          (w.mesh.material as THREE.Material).dispose();
          lotusWaves.splice(i, 1);
        } else {
          w.mesh.scale.setScalar(1 + t * 8.5);
          (w.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.85;
        }
      }

      // Apply optional HUD camera yaw nudge
      if (camNudge.current.yaw !== 0) {
        const deltaAngle = camNudge.current.yaw * dt * 1.9;
        _vec3.copy(camera.position).sub(controls.target);
        const cosA = Math.cos(deltaAngle);
        const sinA = Math.sin(deltaAngle);
        const rx = _vec3.x * cosA - _vec3.z * sinA;
        const rz = _vec3.x * sinA + _vec3.z * cosA;
        camera.position.set(controls.target.x + rx, camera.position.y, controls.target.z + rz);
      }

      // Smooth Damped 3-Mode Camera Choreography
      if (camMode === 'ASAN_DARBAR') {
        _targetGoal.set(KELI_KUNJ_ASAN_WORLD.x - 0.1, 1.85, KELI_KUNJ_ASAN_WORLD.z);
        _camGoal.set(13.1, 2.38, -8.35);
        controls.target.lerp(_targetGoal, Math.min(1, dt * 4.5));
        camera.position.lerp(_camGoal, Math.min(1, dt * 4.5));
      } else if (camMode === 'ORBIT_KELI_KUNJ') {
        _targetGoal.set(15.5, 2.2, -10);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, 4.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 4.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, 4.5, dt);
      } else {
        // Restore comfortable 3rd-person follow offset when returning from Darbar close-up
        if (sim.prevCamMode === 'ASAN_DARBAR') {
          camera.position.set(sim.playerPos.x - 7.5, sim.playerPos.y + 5.8, sim.playerPos.z + 7.5);
        }
        const offsetX = camera.position.x - controls.target.x;
        const offsetY = camera.position.y - controls.target.y;
        const offsetZ = camera.position.z - controls.target.z;

        const nextTx = THREE.MathUtils.damp(controls.target.x, sim.playerPos.x, 6.5, dt);
        const nextTy = THREE.MathUtils.damp(controls.target.y, sim.playerPos.y + 1.35, 6.5, dt);
        const nextTz = THREE.MathUtils.damp(controls.target.z, sim.playerPos.z, 6.5, dt);

        _camGoal.set(nextTx + offsetX, nextTy + offsetY, nextTz + offsetZ);
        controls.target.set(nextTx, nextTy, nextTz);
        camera.position.copy(_camGoal);
      }
      sim.prevCamMode = camMode;

      controls.update();
      // Sync Minimap telemetry (zero React state allocations)
      camera.getWorldDirection(_vec3);
      miniRef.current.playerX = sim.playerPos.x;
      miniRef.current.playerZ = sim.playerPos.z;
      miniRef.current.camYaw = Math.atan2(_vec3.x, -_vec3.z);

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      envTarget.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });

      [
        sandstoneRedTex,
        sandstoneCreamTex,
        stoneBumpTex,
        courtyardTex,
        marbleBumpTex,
        groundTex,
        girCowTex,
        keliSignTex,
        radhaMandirSignTex,
        radhaDarshanTex,
        shadowTex,
        maharajFaceTex,
        darbarBackdropTex,
        darbarCarpetTex,
        skyDomeTex,
        asphaltTex,
        asphaltEW,
        asphaltBumpTex,
      ].forEach((t) => t.dispose());

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#251E19] text-[#FAF6EF] p-6">
        <div className="max-w-md text-center space-y-2">
          <p className="font-display text-2xl font-semibold">3D View Paused</p>
          <p className="text-sm text-amber-100/80">{webglError}</p>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full relative" />;
};
