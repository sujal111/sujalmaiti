import { Line } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, type Group, type Points } from 'three'

type EdgeLine = {
  geometry: { setPositions: (positions: number[]) => void }
}

type Vec4 = [number, number, number, number]

const VERTICES: Vec4[] = []
for (let i = 0; i < 16; i += 1) {
  VERTICES.push([
    i & 1 ? 1 : -1,
    i & 2 ? 1 : -1,
    i & 4 ? 1 : -1,
    i & 8 ? 1 : -1,
  ])
}

const EDGES: [number, number][] = []
for (let i = 0; i < 16; i += 1) {
  for (let j = i + 1; j < 16; j += 1) {
    const diff =
      Number(VERTICES[i][0] !== VERTICES[j][0]) +
      Number(VERTICES[i][1] !== VERTICES[j][1]) +
      Number(VERTICES[i][2] !== VERTICES[j][2]) +
      Number(VERTICES[i][3] !== VERTICES[j][3])
    if (diff === 1) EDGES.push([i, j])
  }
}

function rotate4(v: Vec4, ax: number, ay: number, aw: number): Vec4 {
  let [x, y, z, w] = v
  let c = Math.cos(ax)
  let s = Math.sin(ax)
  ;[x, w] = [x * c - w * s, x * s + w * c]
  c = Math.cos(ay)
  s = Math.sin(ay)
  ;[y, w] = [y * c - w * s, y * s + w * c]
  c = Math.cos(aw)
  s = Math.sin(aw)
  ;[z, w] = [z * c - w * s, z * s + w * c]
  return [x, y, z, w]
}

function project(v: Vec4, scale: number): [number, number, number] {
  const depth = 2.55 - v[3]
  const k = scale / depth
  return [v[0] * k, v[1] * k, v[2] * k]
}

function Tesseract({
  scroll,
  pointer,
  reduced,
  mobile,
}: {
  scroll: number
  pointer: { x: number; y: number }
  reduced: boolean
  mobile: boolean
}) {
  const group = useRef<Group>(null)
  const lines = useRef<(EdgeLine | null)[]>([])
  const nodes = useRef<Group>(null)
  const projected = useMemo(
    () => VERTICES.map(() => [0, 0, 0] as [number, number, number]),
    [],
  )

  useFrame((state) => {
    const t = reduced ? 0.4 : state.clock.elapsedTime
    const ax = t * 0.35 + scroll * Math.PI * 1.4
    const ay = t * 0.22 + pointer.x * 0.35
    const aw = t * 0.18 + scroll * 2.2 + pointer.y * 0.25
    const scale = mobile ? 1.45 : 2.05

    VERTICES.forEach((vertex, index) => {
      projected[index] = project(rotate4(vertex, ax, ay, aw), scale)
    })

    EDGES.forEach(([a, b], index) => {
      const line = lines.current[index]
      const pa = projected[a]
      const pb = projected[b]
      line?.geometry.setPositions([pa[0], pa[1], pa[2], pb[0], pb[1], pb[2]])
    })

    if (nodes.current) {
      nodes.current.children.forEach((child, index) => {
        const point = projected[index]
        child.position.set(point[0], point[1], point[2])
      })
    }

    if (group.current) {
      group.current.rotation.x = pointer.y * 0.18 + scroll * 0.4
      group.current.rotation.y = pointer.x * 0.28 + t * 0.08
      group.current.position.y = mobile ? 1.85 : 0.55
      group.current.position.x = mobile ? 0 : 1.45
    }
  })

  return (
    <group ref={group}>
      {EDGES.map(([a, b], index) => (
        <Line
          key={`${a}-${b}`}
          ref={(node) => {
            lines.current[index] = node as EdgeLine | null
          }}
          points={[
            [0, 0, 0],
            [0.01, 0.01, 0.01],
          ]}
          color="#2c002a"
          lineWidth={mobile ? 2.2 : 2.6}
          transparent
          opacity={mobile ? 0.32 : 0.28}
        />
      ))}
      <group ref={nodes}>
        {VERTICES.map((_, index) => (
          <mesh key={index}>
            <sphereGeometry args={[mobile ? 0.04 : 0.048, 10, 10]} />
            <meshBasicMaterial color="#d94672" />
          </mesh>
        ))}
      </group>
      <mesh>
        <icosahedronGeometry args={[mobile ? 0.28 : 0.38, 1]} />
        <meshBasicMaterial color="#d94672" wireframe transparent opacity={0.75} />
      </mesh>
    </group>
  )
}

function Dust({ count, reduced }: { count: number; reduced: boolean }) {
  const points = useRef<Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const seed = (i + 1) * 16807
      arr[i * 3] = (((seed % 1000) / 1000) - 0.5) * 16
      arr[i * 3 + 1] = ((((seed * 3) % 1000) / 1000) - 0.5) * 12
      arr[i * 3 + 2] = ((((seed * 7) % 1000) / 1000) - 0.5) * 10
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!points.current || reduced) return
    points.current.rotation.y = state.clock.elapsedTime * 0.02
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.08
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8a6a7a"
        size={0.025}
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}

function CameraRig({
  scroll,
  pointer,
}: {
  scroll: number
  pointer: { x: number; y: number }
}) {
  useFrame((state) => {
    state.camera.position.x += (pointer.x * 0.35 - state.camera.position.x) * 0.04
    state.camera.position.y +=
      (-pointer.y * 0.2 + scroll * 0.6 - state.camera.position.y) * 0.04
    state.camera.position.z += (6.2 - scroll * 1.1 - state.camera.position.z) * 0.04
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export function World({
  scroll,
  pointer,
  reduced,
  mobile,
}: {
  scroll: number
  pointer: { x: number; y: number }
  reduced: boolean
  mobile: boolean
}) {
  return (
    <div className="world" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.35] : [1, 1.8]}
        camera={{ position: [0, 0, 6.2], fov: mobile ? 58 : 48 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <color attach="background" args={[new Color('#fbf6f1')]} />
        <fog attach="fog" args={['#fbf6f1', 8, 18]} />
        <CameraRig scroll={scroll} pointer={pointer} />
        <Dust count={mobile ? 160 : 520} reduced={reduced} />
        <Tesseract
          scroll={scroll}
          pointer={pointer}
          reduced={reduced}
          mobile={mobile}
        />
      </Canvas>
    </div>
  )
}
