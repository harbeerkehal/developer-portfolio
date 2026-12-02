import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import type { ReactNode } from 'react';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import * as THREE from 'three';

import './InteractiveGeometry.css';


/* Geometry configuration */

const GEOMETRY_CONFIG = {
  radius: 1.15,
  tubeRadius: 0.38,
  tubularSegments: 180,
  radialSegments: 24,
  p: 2,
  q: 3,
  rotationSpeed: 0.15,
};


/* Reduced-motion accessibility */

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return reducedMotion;
}


/* Create a quadrilateral wireframe */

function createQuadWireframe(
  geometry: THREE.BufferGeometry,
  tubularSegments: number,
  radialSegments: number
) {
  const positions = geometry.getAttribute('position');
  const vertices: number[] = [];

  const rowSize = radialSegments + 1;

  function addEdge(start: number, end: number) {
    vertices.push(
      positions.getX(start),
      positions.getY(start),
      positions.getZ(start),

      positions.getX(end),
      positions.getY(end),
      positions.getZ(end)
    );
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const current = i * rowSize + j;

      // Edges around the tube
      addEdge(current, current + 1);

      // Edges along the tube
      addEdge(current, current + rowSize);
    }
  }

  const wireframe = new THREE.BufferGeometry();

  wireframe.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(vertices, 3)
  );

  return wireframe;
}


/* Main torus knot object */

interface TorusKnotProps {
  reducedMotion: boolean;
  wireframeColor: string;
  surfaceColor: string;
}

function TorusKnot({
  reducedMotion,
  wireframeColor,
  surfaceColor,
}: TorusKnotProps) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    return new THREE.TorusKnotGeometry(
      GEOMETRY_CONFIG.radius,
      GEOMETRY_CONFIG.tubeRadius,
      GEOMETRY_CONFIG.tubularSegments,
      GEOMETRY_CONFIG.radialSegments,
      GEOMETRY_CONFIG.p,
      GEOMETRY_CONFIG.q
    );
  }, []);

  const wireframeGeometry = useMemo(() => {
    return createQuadWireframe(
      geometry,
      GEOMETRY_CONFIG.tubularSegments,
      GEOMETRY_CONFIG.radialSegments
    );
  }, [geometry]);

  /* Release geometry resources when unmounted */

  useEffect(() => {
    return () => {
      geometry.dispose();
      wireframeGeometry.dispose();
    };
  }, [geometry, wireframeGeometry]);


  /* Frame-by-frame animation */

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    const frameDelta = Math.min(delta, 0.05);

    // Continuous idle rotation
    groupRef.current.rotation.y +=
      frameDelta * GEOMETRY_CONFIG.rotationSpeed;

    // Subtle cursor-responsive movement
    const targetRotationX =
      0.35 + state.pointer.y * 0.18;

    const targetRotationZ =
      -0.2 + state.pointer.x * 0.12;

    const damping = 1 - Math.exp(-3 * frameDelta);

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotationX,
      damping
    );

    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotationZ,
      damping
    );
  });


  return (
    <group
      ref={groupRef}
      rotation={[0.35, 0.4, -0.2]}
      dispose={null}
    >

      {/* Dark surface hides rear-facing wireframe edges */}

      <mesh geometry={geometry}>
        <meshBasicMaterial
          color={surfaceColor}
          polygonOffset
          polygonOffsetFactor={1}
          polygonOffsetUnits={1}
        />
      </mesh>

      {/* Visible quadrilateral wireframe */}

      <lineSegments geometry={wireframeGeometry}>
        <lineBasicMaterial
          color={wireframeColor}
          transparent
          opacity={0.8}
          depthTest
          depthWrite={false}
        />
      </lineSegments>

    </group>
  );
}


/* Fallback for unsupported WebGL environments */

function GeometryFallback() {
  return (
    <div className="geometry-fallback">

      <svg
        viewBox="0 0 200 200"
        width="180"
        height="180"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        >
          <ellipse
            cx="100"
            cy="100"
            rx="72"
            ry="38"
            transform="rotate(30 100 100)"
          />

          <ellipse
            cx="100"
            cy="100"
            rx="72"
            ry="38"
            transform="rotate(90 100 100)"
          />

          <ellipse
            cx="100"
            cy="100"
            rx="72"
            ry="38"
            transform="rotate(150 100 100)"
          />

          <circle cx="100" cy="100" r="72" />
        </g>
      </svg>

      <span className="mono-label">
        Geometric Study
      </span>

      <span className="geometry-fallback-note">
        Interactive rendering unavailable
      </span>

    </div>
  );
}


/* Catch rendering errors without crashing the website */

class GeometryErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  render() {
    if (this.state.hasError) {
      return <GeometryFallback />;
    }

    return this.props.children;
  }
}


/* Public interactive geometry component */

function InteractiveGeometry() {
  const reducedMotion = useReducedMotion();

  const styles = getComputedStyle(document.documentElement);

  const wireframeColor =
    styles.getPropertyValue('--color-wireframe').trim()
    || '#d4d0c7';

  const surfaceColor =
    styles.getPropertyValue('--color-dark').trim()
    || '#111212';

  return (
    <div
      className="interactive-geometry"
      role="group"
      aria-label="Interactive three-dimensional torus knot"
    >
      <GeometryErrorBoundary>

        <Canvas
          camera={{
            position: [0, 0, 6.5],
            fov: 42,
          }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
          }}
          frameloop={reducedMotion ? 'demand' : 'always'}
          fallback={<GeometryFallback />}
        >

          <TorusKnot
            reducedMotion={reducedMotion}
            wireframeColor={wireframeColor}
            surfaceColor={surfaceColor}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate
            enableDamping={!reducedMotion}
            dampingFactor={0.08}
            rotateSpeed={0.65}
          />

        </Canvas>

      </GeometryErrorBoundary>
    </div>
  );
}

export default InteractiveGeometry;
