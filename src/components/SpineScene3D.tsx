import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, Html } from '@react-three/drei';
import { SPINE_STAGES } from '../data/siteContent';

export interface SpineScrollState {
  progress: number; // 0..1 across full 5-stage section
  stageIndex: number;
  freeOrbit: boolean;
}

/** Generate a subtle procedural cortical bone bump texture (100% offline). */
function createBoneBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = Math.random() * 2.2 + 0.4;
      const v = Math.floor(110 + Math.random() * 38);
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Delicate vertical trabecular streaks
    ctx.strokeStyle = 'rgba(155,155,155,0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * size;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (Math.random() - 0.5) * 14, size);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/** Build a smooth kidney-shaped (reniform) lumbar vertebral body shape. */
function createVertebralBodyShape(width: number, depth: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width * 0.5;
  const hd = depth * 0.5;
  s.moveTo(0, -hd * 0.68); // Slight posterior concave indent for spinal canal
  s.bezierCurveTo(hw * 0.48, -hd * 0.68, hw * 1.05, -hd * 0.38, hw * 0.98, hd * 0.08);
  s.bezierCurveTo(hw * 0.92, hd * 0.62, hw * 0.5, hd * 1.0, 0, hd * 1.0);
  s.bezierCurveTo(-hw * 0.5, hd * 1.0, -hw * 0.92, hd * 0.62, -hw * 0.98, hd * 0.08);
  s.bezierCurveTo(-hw * 1.05, -hd * 0.38, -hw * 0.48, -hd * 0.68, 0, -hd * 0.68);
  return s;
}

/** Create one sculpted lumbar vertebra (body + pedicles + laminae + transverse + spinous processes). */
const LumbarVertebra: React.FC<{
  position: [number, number, number];
  rotationX: number;
  width: number;
  depth: number;
  height: number;
  boneMat: THREE.MeshStandardMaterial;
  highlight?: boolean;
}> = ({ position, rotationX, width, depth, height, boneMat }) => {
  const bodyGeo = useMemo(() => {
    const shape = createVertebralBodyShape(width, depth);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.028,
      bevelThickness: 0.026,
    });
    geo.rotateX(Math.PI / 2);
    geo.translate(0, height * 0.5, 0);
    geo.computeVertexNormals();
    return geo;
  }, [width, depth, height]);

  const spinousGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, height * 0.35);
    s.quadraticCurveTo(0.05, height * 0.1, 0.36, -height * 0.18);
    s.quadraticCurveTo(0.42, -height * 0.32, 0.34, -height * 0.48);
    s.quadraticCurveTo(0.14, -height * 0.4, 0, -height * 0.25);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.068,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.018,
      bevelThickness: 0.016,
    });
    g.rotateY(Math.PI / 2);
    g.translate(-0.034, 0, -depth * 0.62);
    g.computeVertexNormals();
    return g;
  }, [height, depth]);

  const pedicleOffset = width * 0.3;

  return (
    <group position={position} rotation={[rotationX, 0, 0]}>
      {/* Main vertebral body */}
      <mesh geometry={bodyGeo} material={boneMat} castShadow receiveShadow />

      {/* Posterior vertebral arch (pedicles + laminae) */}
      <group>
        {/* Left & Right Pedicles */}
        <mesh
          position={[pedicleOffset, height * 0.05, -depth * 0.36]}
          rotation={[Math.PI * 0.5, 0, -0.22]}
          material={boneMat}
          castShadow
        >
          <cylinderGeometry args={[0.055, 0.062, depth * 0.38, 12]} />
        </mesh>
        <mesh
          position={[-pedicleOffset, height * 0.05, -depth * 0.36]}
          rotation={[Math.PI * 0.5, 0, 0.22]}
          material={boneMat}
          castShadow
        >
          <cylinderGeometry args={[0.055, 0.062, depth * 0.38, 12]} />
        </mesh>

        {/* Left & Right Laminae converging into spinous base */}
        <mesh
          position={[pedicleOffset * 0.52, height * 0.02, -depth * 0.58]}
          rotation={[0.16, 0.55, Math.PI * 0.5]}
          material={boneMat}
          castShadow
        >
          <capsuleGeometry args={[0.048, width * 0.24, 6, 12]} />
        </mesh>
        <mesh
          position={[-pedicleOffset * 0.52, height * 0.02, -depth * 0.58]}
          rotation={[0.16, -0.55, Math.PI * 0.5]}
          material={boneMat}
          castShadow
        >
          <capsuleGeometry args={[0.048, width * 0.24, 6, 12]} />
        </mesh>

        {/* Transverse Processes */}
        <mesh
          position={[width * 0.54, height * 0.08, -depth * 0.38]}
          rotation={[0, -0.25, Math.PI * 0.5]}
          material={boneMat}
          castShadow
        >
          <capsuleGeometry args={[0.036, 0.24, 6, 12]} />
        </mesh>
        <mesh
          position={[-width * 0.54, height * 0.08, -depth * 0.38]}
          rotation={[0, 0.25, Math.PI * 0.5]}
          material={boneMat}
          castShadow
        >
          <capsuleGeometry args={[0.036, 0.24, 6, 12]} />
        </mesh>

        {/* Articular Facets */}
        <mesh
          position={[pedicleOffset * 0.9, height * 0.28, -depth * 0.52]}
          material={boneMat}
        >
          <sphereGeometry args={[0.056, 12, 12]} />
        </mesh>
        <mesh
          position={[-pedicleOffset * 0.9, height * 0.28, -depth * 0.52]}
          material={boneMat}
        >
          <sphereGeometry args={[0.056, 12, 12]} />
        </mesh>
        <mesh
          position={[pedicleOffset * 0.85, -height * 0.3, -depth * 0.55]}
          material={boneMat}
        >
          <sphereGeometry args={[0.052, 12, 12]} />
        </mesh>
        <mesh
          position={[-pedicleOffset * 0.85, -height * 0.3, -depth * 0.55]}
          material={boneMat}
        >
          <sphereGeometry args={[0.052, 12, 12]} />
        </mesh>

        {/* Dorsal Spinous Process */}
        <mesh geometry={spinousGeo} material={boneMat} castShadow />
      </group>
    </group>
  );
};

/** Sculpted Sacrum & Coccyx */
const SacrumAndPelvis: React.FC<{ boneMat: THREE.MeshStandardMaterial }> = ({
  boneMat,
}) => {
  const sacrumGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.46, 0.36);
    s.quadraticCurveTo(0, 0.44, 0.46, 0.36);
    s.bezierCurveTo(0.42, 0.08, 0.28, -0.22, 0.14, -0.42);
    s.quadraticCurveTo(0, -0.56, -0.14, -0.42);
    s.bezierCurveTo(-0.28, -0.22, -0.42, 0.08, -0.46, 0.36);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    });
    g.translate(0, 0, -0.18);
    g.computeVertexNormals();
    return g;
  }, []);

  // Flared iliac wing built with organic curved profile
  const buildIliumGeo = (side: 1 | -1) => {
    const s = new THREE.Shape();
    s.moveTo(side * 0.38, 0.28);
    s.bezierCurveTo(
      side * 0.82,
      0.55,
      side * 1.18,
      0.34,
      side * 1.15,
      -0.02
    );
    s.bezierCurveTo(
      side * 1.1,
      -0.36,
      side * 0.86,
      -0.58,
      side * 0.72,
      -0.66
    );
    // Greater sciatic notch curve back toward sacrum
    s.bezierCurveTo(
      side * 0.56,
      -0.46,
      side * 0.48,
      -0.18,
      side * 0.34,
      -0.14
    );
    s.closePath();

    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.11,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.038,
      bevelThickness: 0.042,
    });
    g.translate(0, 0, -0.04);
    g.computeVertexNormals();
    return g;
  };

  const rightIlium = useMemo(() => buildIliumGeo(1), []);
  const leftIlium = useMemo(() => buildIliumGeo(-1), []);

  // Ischial/pubic arch rings wrapping anteriorly
  const createPubicArch = (side: 1 | -1) => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.74, -0.58, 0.05),
      new THREE.Vector3(side * 0.68, -0.84, 0.12),
      new THREE.Vector3(side * 0.36, -0.88, 0.42),
      new THREE.Vector3(side * 0.06, -0.74, 0.54),
    ]);
  };

  const rightArchGeo = useMemo(
    () => new THREE.TubeGeometry(createPubicArch(1), 24, 0.075, 12, false),
    []
  );
  const leftArchGeo = useMemo(
    () => new THREE.TubeGeometry(createPubicArch(-1), 24, 0.075, 12, false),
    []
  );

  // Iliac crest ridge curve wrapping forward
  const rightCrestGeo = useMemo(
    () =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.42, 0.28, -0.08),
          new THREE.Vector3(0.84, 0.44, 0.08),
          new THREE.Vector3(1.12, 0.2, 0.32),
          new THREE.Vector3(1.06, -0.22, 0.38),
        ]),
        24,
        0.07,
        12,
        false
      ),
    []
  );
  const leftCrestGeo = useMemo(
    () =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.42, 0.28, -0.08),
          new THREE.Vector3(-0.84, 0.44, 0.08),
          new THREE.Vector3(-1.12, 0.2, 0.32),
          new THREE.Vector3(-1.06, -0.22, 0.38),
        ]),
        24,
        0.07,
        12,
        false
      ),
    []
  );

  return (
    <group position={[0, -0.18, -0.06]}>
      {/* Sacrum */}
      <mesh
        geometry={sacrumGeo}
        material={boneMat}
        rotation={[0.32, 0, 0]}
        castShadow
        receiveShadow
      />
      {/* Sacral ala wings */}
      <mesh
        position={[0.38, 0.24, -0.14]}
        rotation={[0.25, -0.2, -0.4]}
        material={boneMat}
      >
        <sphereGeometry args={[0.16, 16, 16]} />
      </mesh>
      <mesh
        position={[-0.38, 0.24, -0.14]}
        rotation={[0.25, 0.2, 0.4]}
        material={boneMat}
      >
        <sphereGeometry args={[0.16, 16, 16]} />
      </mesh>

      {/* Coccyx tail tip */}
      <mesh position={[0, -0.58, 0.0]} rotation={[0.48, 0, 0]} material={boneMat}>
        <coneGeometry args={[0.085, 0.24, 12]} />
      </mesh>

      {/* Right Ilium */}
      <group rotation={[0.08, -0.26, 0]}>
        <mesh geometry={rightIlium} material={boneMat} castShadow receiveShadow />
      </group>
      {/* Left Ilium */}
      <group rotation={[0.08, 0.26, 0]}>
        <mesh geometry={leftIlium} material={boneMat} castShadow receiveShadow />
      </group>

      {/* Anterior crests & pubic rings */}
      <mesh geometry={rightCrestGeo} material={boneMat} castShadow />
      <mesh geometry={leftCrestGeo} material={boneMat} castShadow />
      <mesh geometry={rightArchGeo} material={boneMat} castShadow />
      <mesh geometry={leftArchGeo} material={boneMat} castShadow />

      {/* Pubic symphysis bridge */}
      <mesh position={[0, -0.74, 0.54]} material={boneMat}>
        <boxGeometry args={[0.14, 0.16, 0.1]} />
      </mesh>

      {/* Right & Left Femur (Hip + Upper Leg Bones) */}
      {[1, -1].map((side) => (
        <group key={side} position={[side * 0.86, -0.56, 0.16]}>
          {/* Femoral head inside acetabulum */}
          <mesh material={boneMat} castShadow>
            <sphereGeometry args={[0.165, 20, 20]} />
          </mesh>
          {/* Femoral neck */}
          <mesh
            position={[side * 0.18, -0.1, 0]}
            rotation={[0, 0, side * 1.08]}
            material={boneMat}
          >
            <capsuleGeometry args={[0.072, 0.22, 8, 12]} />
          </mesh>
          {/* Greater trochanter */}
          <mesh position={[side * 0.3, -0.16, -0.02]} material={boneMat}>
            <sphereGeometry args={[0.115, 16, 16]} />
          </mesh>
          {/* Femur shaft descending toward knee */}
          <mesh
            position={[side * 0.22, -1.28, 0.04]}
            rotation={[0.03, 0, -side * 0.055]}
            material={boneMat}
            castShadow
          >
            <cylinderGeometry args={[0.095, 0.088, 2.25, 18]} />
          </mesh>
          {/* Subtle knee condyles hint */}
          <mesh position={[side * 0.15, -2.42, 0.06]} material={boneMat}>
            <boxGeometry args={[0.3, 0.18, 0.22]} />
          </mesh>
          {/* Upper tibia continuation */}
          <mesh position={[side * 0.15, -2.9, 0.04]} material={boneMat}>
            <cylinderGeometry args={[0.085, 0.068, 0.85, 14]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Subtle translucent lower-body silhouette for Stage 4 & 5 context */
const BodySilhouette: React.FC<{ opacityRef: React.MutableRefObject<number> }> = ({
  opacityRef,
}) => {
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);

  useFrame(() => {
    if (matRef.current) {
      matRef.current.opacity = opacityRef.current * 0.14;
      matRef.current.visible = opacityRef.current > 0.02;
    }
  });

  const silhouetteMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#A9B7A0',
        roughness: 0.9,
        metalness: 0,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    []
  );

  return (
    <group>
      {/* Waist / lower torso envelope */}
      <mesh position={[0, 0.85, 0]} scale={[1.28, 1, 0.72]}>
        <cylinderGeometry args={[0.88, 1.02, 2.0, 28]} />
        <meshPhysicalMaterial
          ref={matRef}
          color="#A9B7A0"
          roughness={0.85}
          metalness={0}
          transparent
          opacity={0}
          depthWrite={false}
          side={THREE.FrontSide}
        />
      </mesh>
      {/* Hips / pelvis envelope */}
      <mesh position={[0, -0.35, 0.02]} scale={[1.22, 0.9, 0.72]} material={silhouetteMat}>
        <sphereGeometry args={[1.18, 28, 20]} />
      </mesh>
      {/* Sync shared silhouette material opacity via small updater */}
      <SilhouetteOpacitySync mat={silhouetteMat} opacityRef={opacityRef} />
      {/* Right & Left Thighs */}
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.68, -1.7, 0.05]}
            rotation={[0.02, 0, -side * 0.05]}
            scale={[1, 1, 0.92]}
            material={silhouetteMat}
          >
            <cylinderGeometry args={[0.52, 0.36, 2.15, 24]} />
          </mesh>
          <mesh
            position={[side * 0.63, -3.1, 0.05]}
            scale={[1, 1, 0.9]}
            material={silhouetteMat}
          >
            <cylinderGeometry args={[0.31, 0.23, 1.15, 20]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const SilhouetteOpacitySync: React.FC<{
  mat: THREE.MeshPhysicalMaterial;
  opacityRef: React.MutableRefObject<number>;
}> = ({ mat, opacityRef }) => {
  useFrame(() => {
    mat.opacity = opacityRef.current * 0.13;
    mat.visible = opacityRef.current > 0.02;
  });
  return null;
};

/** Helper to interpolate smoothly across the 5 stage keyframes. */
function sampleStages(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  const maxIdx = SPINE_STAGES.length - 1;
  const scaled = clamped * maxIdx;
  const i0 = Math.min(Math.floor(scaled), maxIdx);
  const i1 = Math.min(i0 + 1, maxIdx);
  const rawT = scaled - i0;
  // Smoothstep easing between stages
  const t = rawT * rawT * (3 - 2 * rawT);
  const a = SPINE_STAGES[i0];
  const b = SPINE_STAGES[i1];

  const lerp = (x: number, y: number) => x + (y - x) * t;
  return {
    camPos: new THREE.Vector3(
      lerp(a.cameraPosition[0], b.cameraPosition[0]),
      lerp(a.cameraPosition[1], b.cameraPosition[1]),
      lerp(a.cameraPosition[2], b.cameraPosition[2])
    ),
    camTarget: new THREE.Vector3(
      lerp(a.cameraTarget[0], b.cameraTarget[0]),
      lerp(a.cameraTarget[1], b.cameraTarget[1]),
      lerp(a.cameraTarget[2], b.cameraTarget[2])
    ),
    bulge: lerp(a.bulgeAmount, b.bulgeAmount),
    irritation: lerp(a.irritationAmount, b.irritationAmount),
    pathway: lerp(a.pathwayProgress, b.pathwayProgress),
    silhouette: lerp(a.showSilhouette ? 1 : 0, b.showSilhouette ? 1 : 0),
    showLabels: SPINE_STAGES[Math.round(scaled)].showLabels,
  };
}

/** Main animated anatomical assembly inside R3F Canvas. */
const SpineAssembly: React.FC<{
  scrollStateRef: React.MutableRefObject<SpineScrollState>;
}> = ({ scrollStateRef }) => {
  const { camera, size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const bulgeMeshRef = useRef<THREE.Mesh>(null);
  const irritationMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const pulseBeaconRef = useRef<THREE.Mesh>(null);
  const glowSphereRef = useRef<THREE.Mesh>(null);
  const silhouetteOpacityRef = useRef(0);
  const currentLookAt = useRef(new THREE.Vector3(0, 0.42, 0));
  const worldUp = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const forwardVec = useMemo(() => new THREE.Vector3(), []);
  const rightVec = useMemo(() => new THREE.Vector3(), []);
  const framedTarget = useMemo(() => new THREE.Vector3(), []);
  const [labelsVisible, setLabelsVisible] = React.useState(false);

  // Materials created once
  const boneBump = useMemo(() => createBoneBumpTexture(), []);
  const boneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#EAE2D2',
        roughness: 0.62,
        metalness: 0.04,
        bumpMap: boneBump,
        bumpScale: 0.012,
      }),
    [boneBump]
  );

  const discMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#CDBEAA',
        roughness: 0.44,
        metalness: 0.02,
      }),
    []
  );

  const bulgeDiscMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#CDBEAA',
        emissive: '#B86A32',
        emissiveIntensity: 0,
        roughness: 0.38,
        metalness: 0.03,
      }),
    []
  );

  const neutralNerveMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D5C39F',
        roughness: 0.45,
        metalness: 0.02,
      }),
    []
  );

  // Vertebral stack layout from L5 (bottom) up to L1 (top) with natural lumbar lordosis
  const vertebrae = useMemo(
    () => [
      { id: 'L5', pos: [0, 0.46, 0.04] as [number, number, number], rotX: 0.16, w: 0.68, d: 0.46, h: 0.25 },
      { id: 'L4', pos: [0, 0.86, 0.11] as [number, number, number], rotX: 0.07, w: 0.66, d: 0.44, h: 0.24 },
      { id: 'L3', pos: [0, 1.25, 0.13] as [number, number, number], rotX: -0.02, w: 0.63, d: 0.42, h: 0.23 },
      { id: 'L2', pos: [0, 1.63, 0.1] as [number, number, number], rotX: -0.09, w: 0.6, d: 0.4, h: 0.22 },
      { id: 'L1', pos: [0, 1.99, 0.03] as [number, number, number], rotX: -0.14, w: 0.56, d: 0.38, h: 0.21 },
    ],
    []
  );

  // Build intervertebral disc geometries
  const discs = useMemo(() => {
    const specs = [
      { id: 'L5-S1', y: 0.26, z: 0.0, rotX: 0.22, w: 0.66, d: 0.45, h: 0.12 },
      { id: 'L4-L5', y: 0.66, z: 0.08, rotX: 0.11, w: 0.65, d: 0.43, h: 0.12 },
      { id: 'L3-L4', y: 1.055, z: 0.125, rotX: 0.02, w: 0.63, d: 0.41, h: 0.115 },
      { id: 'L2-L3', y: 1.44, z: 0.115, rotX: -0.06, w: 0.6, d: 0.39, h: 0.11 },
      { id: 'L1-L2', y: 1.81, z: 0.065, rotX: -0.11, w: 0.56, d: 0.37, h: 0.105 },
    ];
    return specs.map((d) => {
      const shape = createVertebralBodyShape(d.w * 0.96, d.d * 0.96);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: d.h,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.022,
        bevelThickness: 0.02,
      });
      geo.rotateX(Math.PI / 2);
      geo.translate(0, d.h * 0.5, 0);
      geo.computeVertexNormals();
      return { ...d, geo };
    });
  }, []);

  // Anatomical right sciatic nerve curve (from L4-L5 root through pelvis, glute, posterior thigh, lower leg)
  const rightSciaticCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.24, 0.58, -0.08),   // L4-L5 nerve root exit
        new THREE.Vector3(0.42, 0.25, -0.2),    // Lumbosacral trunk
        new THREE.Vector3(0.48, -0.15, -0.24),  // Sacral plexus convergence
        new THREE.Vector3(0.62, -0.62, -0.22),  // Greater sciatic notch (pelvic outlet)
        new THREE.Vector3(0.76, -1.04, -0.24),  // Deep gluteal region
        new THREE.Vector3(0.74, -1.68, -0.16),  // Mid posterior thigh
        new THREE.Vector3(0.69, -2.38, -0.11),  // Popliteal approach
        new THREE.Vector3(0.68, -3.12, -0.12),  // Lower leg (tibial continuation)
      ]),
    []
  );

  // Subtle left sciatic nerve curve for bilateral anatomical balance
  const leftSciaticCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.24, 0.58, -0.08),
        new THREE.Vector3(-0.42, 0.25, -0.2),
        new THREE.Vector3(-0.48, -0.15, -0.24),
        new THREE.Vector3(-0.62, -0.62, -0.22),
        new THREE.Vector3(-0.76, -1.04, -0.24),
        new THREE.Vector3(-0.74, -1.68, -0.16),
        new THREE.Vector3(-0.69, -2.38, -0.11),
        new THREE.Vector3(-0.68, -3.12, -0.12),
      ]),
    []
  );

  const rightSciaticBaseGeo = useMemo(
    () => new THREE.TubeGeometry(rightSciaticCurve, 96, 0.036, 14, false),
    [rightSciaticCurve]
  );
  const rightSciaticHighlightGeo = useMemo(
    () => new THREE.TubeGeometry(rightSciaticCurve, 96, 0.052, 14, false),
    [rightSciaticCurve]
  );
  const leftSciaticGeo = useMemo(
    () => new THREE.TubeGeometry(leftSciaticCurve, 64, 0.028, 10, false),
    [leftSciaticCurve]
  );

  // Additional contributing roots (S1/S2 and L3/L2) merging naturally
  const secondaryRoots = useMemo(() => {
    const curves = [
      // Right S1 merging into sciatic trunk
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.24, 0.2, -0.12),
        new THREE.Vector3(0.4, 0.02, -0.21),
        new THREE.Vector3(0.48, -0.15, -0.24),
      ]),
      // Right S2 merging
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.2, -0.12, -0.16),
        new THREE.Vector3(0.38, -0.24, -0.23),
        new THREE.Vector3(0.55, -0.45, -0.22),
      ]),
      // Upper lumbar roots (subtle)
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.22, 1.0, -0.05),
        new THREE.Vector3(0.42, 0.86, -0.12),
        new THREE.Vector3(0.54, 0.68, -0.16),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.22, 1.0, -0.05),
        new THREE.Vector3(-0.42, 0.86, -0.12),
        new THREE.Vector3(-0.54, 0.68, -0.16),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.22, 1.4, -0.04),
        new THREE.Vector3(0.42, 1.24, -0.11),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.22, 1.4, -0.04),
        new THREE.Vector3(-0.42, 1.24, -0.11),
      ]),
      // Left S1
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.24, 0.2, -0.12),
        new THREE.Vector3(-0.4, 0.02, -0.21),
        new THREE.Vector3(-0.48, -0.15, -0.24),
      ]),
    ];
    return curves.map((c) => new THREE.TubeGeometry(c, 20, 0.022, 10, false));
  }, []);

  const scratchPoint = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { progress, freeOrbit } = scrollStateRef.current;
    const s = sampleStages(progress);

    // Subtle slow breathing/turn during Stage 1 normal spine overview
    if (groupRef.current) {
      const targetRotY =
        progress < 0.2 ? Math.sin(t * 0.28) * 0.14 : Math.sin(t * 0.18) * 0.035;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 2.5
      );
    }

    // Scroll-driven camera movement with responsive screen-right framing on desktop
    if (!freeOrbit) {
      camera.position.lerp(s.camPos, 1 - Math.exp(-dt * 4.2));
      framedTarget.copy(s.camTarget);
      if (size.width >= 1024) {
        // Compute camera's screen-right axis and shift target LEFT so the spine sits elegantly right of the editorial text
        forwardVec.subVectors(s.camTarget, s.camPos).normalize();
        rightVec.crossVectors(forwardVec, worldUp).normalize();
        const dist = s.camPos.distanceTo(s.camTarget);
        const shift = dist * 0.145;
        framedTarget.addScaledVector(rightVec, -shift);
      }
      currentLookAt.current.lerp(framedTarget, 1 - Math.exp(-dt * 4.2));
      camera.lookAt(currentLookAt.current);
    }

    // Localized L4–L5 posterolateral disc bulge animation
    if (bulgeMeshRef.current) {
      const scale = 0.01 + s.bulge * 1.0;
      bulgeMeshRef.current.scale.set(
        0.95 + s.bulge * 0.68,
        0.72 + s.bulge * 0.18,
        0.85 + s.bulge * 0.85
      );
      bulgeMeshRef.current.position.set(
        0.19 + s.bulge * 0.085,
        0.655,
        -0.08 - s.bulge * 0.068
      );
      bulgeMeshRef.current.visible = scale > 0.04;
    }

    // Bulge disc subtle amber shift
    bulgeDiscMat.color.lerpColors(
      new THREE.Color('#CDBEAA'),
      new THREE.Color('#C98249'),
      s.bulge * 0.62
    );
    bulgeDiscMat.emissiveIntensity = s.bulge * 0.22 + s.irritation * 0.18;

    // Nerve root irritation pulsing amber highlight
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
    if (irritationMatRef.current) {
      irritationMatRef.current.emissiveIntensity =
        s.irritation * (0.45 + pulse * 0.45);
      irritationMatRef.current.opacity = Math.max(0.0, s.pathway * 0.92);
      irritationMatRef.current.color.lerpColors(
        new THREE.Color('#D4B990'),
        new THREE.Color('#D97E3B'),
        Math.max(s.irritation, s.pathway)
      );
    }

    if (glowSphereRef.current) {
      const glowScale = s.irritation * (0.85 + pulse * 0.35);
      glowSphereRef.current.scale.setScalar(Math.max(0.001, glowScale));
      const m = glowSphereRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = s.irritation * (0.18 + pulse * 0.16);
    }

    // Travelling amber beacon moving smoothly down the sciatic nerve pathway
    if (pulseBeaconRef.current) {
      if (s.pathway > 0.25) {
        const travelT = (t * 0.28) % 1;
        rightSciaticCurve.getPointAt(travelT, scratchPoint);
        pulseBeaconRef.current.position.copy(scratchPoint);
        const beaconScale = s.pathway * (0.85 + 0.2 * Math.sin(t * 5));
        pulseBeaconRef.current.scale.setScalar(beaconScale);
        pulseBeaconRef.current.visible = true;
      } else {
        pulseBeaconRef.current.visible = false;
      }
    }

    // Reveal subtle lower-body silhouette smoothly in Stages 4–5
    silhouetteOpacityRef.current = THREE.MathUtils.lerp(
      silhouetteOpacityRef.current,
      s.silhouette,
      dt * 3.0
    );

    // Sync HTML anatomical pathway labels cleanly
    if (s.showLabels !== labelsVisible) {
      setLabelsVisible(s.showLabels);
    }
  });

  // Draw-range reveal of the amber sciatic pathway tube matching scroll progress
  useFrame(() => {
    const s = sampleStages(scrollStateRef.current.progress);
    const totalIndices = rightSciaticHighlightGeo.index
      ? rightSciaticHighlightGeo.index.count
      : 0;
    if (totalIndices > 0) {
      const revealFraction = Math.min(1, Math.max(0, s.pathway));
      const count = Math.floor((totalIndices * revealFraction) / 3) * 3;
      rightSciaticHighlightGeo.setDrawRange(0, count);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Lumbar Vertebrae L1–L5 */}
      {vertebrae.map((v) => (
        <LumbarVertebra
          key={v.id}
          position={v.pos}
          rotationX={v.rotX}
          width={v.w}
          depth={v.d}
          height={v.h}
          boneMat={boneMat}
        />
      ))}

      {/* Intervertebral Discs */}
      {discs.map((d) => {
        const isHeroDisc = d.id === 'L4-L5';
        return (
          <mesh
            key={d.id}
            geometry={d.geo}
            material={isHeroDisc ? bulgeDiscMat : discMat}
            position={[0, d.y, d.z]}
            rotation={[d.rotX, 0, 0]}
            castShadow
            receiveShadow
          />
        );
      })}

      {/* Localized L4–L5 Posterolateral Disc Bulge (anatomically restrained) */}
      <mesh
        ref={bulgeMeshRef}
        position={[0.22, 0.655, -0.1]}
        material={bulgeDiscMat}
        castShadow
      >
        <sphereGeometry args={[0.105, 24, 24]} />
      </mesh>

      {/* Sacrum, Pelvic Ring & Proximal Femurs */}
      <SacrumAndPelvis boneMat={boneMat} />

      {/* Neutral base nerve roots */}
      {secondaryRoots.map((geo, i) => (
        <mesh key={i} geometry={geo} material={neutralNerveMat} />
      ))}

      {/* Left Sciatic Nerve (subtle reference side) */}
      <mesh geometry={leftSciaticGeo} material={neutralNerveMat} />

      {/* Right Sciatic Nerve (base nerve) */}
      <mesh geometry={rightSciaticBaseGeo} material={neutralNerveMat} />

      {/* Right Sciatic Nerve (scroll-revealed warm amber pathway) */}
      <mesh geometry={rightSciaticHighlightGeo}>
        <meshStandardMaterial
          ref={irritationMatRef}
          color="#D97E3B"
          emissive="#C96F2E"
          emissiveIntensity={0.45}
          roughness={0.35}
          metalness={0.05}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Soft translucent amber halo at irritated L5 nerve root */}
      <mesh ref={glowSphereRef} position={[0.29, 0.56, -0.12]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshBasicMaterial
          color="#E08B45"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Travelling impulse sphere moving gently along the sciatic pathway */}
      <mesh ref={pulseBeaconRef} visible={false}>
        <sphereGeometry args={[0.072, 16, 16]} />
        <meshStandardMaterial
          color="#F5B475"
          emissive="#E07D32"
          emissiveIntensity={1.35}
          roughness={0.2}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Subtle Lower-Body Silhouette (fades in for Stage 4 & 5) */}
      <BodySilhouette opacityRef={silhouetteOpacityRef} />

      {/* Quiet Editorial 3D Labels (Stage 4 only) */}
      {labelsVisible && (
        <>
          <Html position={[0.55, 0.62, -0.05]} distanceFactor={8} zIndexRange={[10, 0]}>
            <div className="pointer-events-none whitespace-nowrap flex items-center gap-2 bg-[#12261F]/80 backdrop-blur-sm border border-[#FAF9F5]/20 px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase text-[#FAF9F5]/90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E08B45]" />
              Lumbar Nerve Root
            </div>
          </Html>
          <Html position={[0.98, -0.68, -0.18]} distanceFactor={8} zIndexRange={[10, 0]}>
            <div className="pointer-events-none whitespace-nowrap flex items-center gap-2 bg-[#12261F]/80 backdrop-blur-sm border border-[#FAF9F5]/20 px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase text-[#FAF9F5]/90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E08B45]" />
              Pelvis &amp; Buttock
            </div>
          </Html>
          <Html position={[1.05, -1.72, -0.12]} distanceFactor={8} zIndexRange={[10, 0]}>
            <div className="pointer-events-none whitespace-nowrap flex items-center gap-2 bg-[#12261F]/80 backdrop-blur-sm border border-[#FAF9F5]/20 px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase text-[#FAF9F5]/90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E08B45]" />
              Posterior Thigh
            </div>
          </Html>
          <Html position={[0.95, -2.92, -0.1]} distanceFactor={8} zIndexRange={[10, 0]}>
            <div className="pointer-events-none whitespace-nowrap flex items-center gap-2 bg-[#12261F]/80 backdrop-blur-sm border border-[#FAF9F5]/20 px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase text-[#FAF9F5]/90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E08B45]" />
              Lower Leg Pathway
            </div>
          </Html>
        </>
      )}
    </group>
  );
};

interface SpineScene3DProps {
  scrollStateRef: React.MutableRefObject<SpineScrollState>;
  freeOrbit: boolean;
}

export const SpineScene3D: React.FC<SpineScene3DProps> = ({
  scrollStateRef,
  freeOrbit,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [2.85, 1.32, 2.55], fov: 36, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <color attach="background" args={['#10241C']} />
      <fog attach="fog" args={['#10241C', 9, 20]} />

      {/* Museum-grade 3-point lighting */}
      <ambientLight intensity={0.42} color="#F2EDE2" />
      <directionalLight
        position={[4.5, 6, 5]}
        intensity={1.55}
        color="#FFF8EC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-4, 2, -3]}
        intensity={0.72}
        color="#B8CBB9"
      />
      <directionalLight
        position={[3.5, 2.5, -5.5]}
        intensity={1.15}
        color="#F8EEDC"
      />
      <pointLight position={[1.5, -1.5, 2.2]} intensity={0.45} color="#E6C9A8" />
      <pointLight position={[1.8, -1.2, -3.2]} intensity={0.55} color="#EBD2B4" />

      {/* Offline procedural studio reflections */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[4, 5, 4]}
          scale={[6, 6, 1]}
          color="#FFF7E8"
        />
        <Lightformer
          form="ring"
          intensity={0.8}
          position={[-4, 2, -2]}
          scale={8}
          color="#A9B7A0"
        />
        <Lightformer
          form="rect"
          intensity={0.4}
          position={[0, -5, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
          color="#1D3E30"
        />
      </Environment>

      <SpineAssembly scrollStateRef={scrollStateRef} />

      {freeOrbit && (
        <OrbitControls
          enablePan={false}
          minDistance={1.5}
          maxDistance={8.5}
          dampingFactor={0.07}
          enableDamping
        />
      )}
    </Canvas>
  );
};
