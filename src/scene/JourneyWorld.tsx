import { Line, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'
import { journey } from '../data/content'

type EdgeLine = {
  geometry: { setPositions: (positions: number[]) => void }
}

type Vec4 = [number, number, number, number]

const VERTICES: Vec4[] = []
for (let i = 0; i < 16; i += 1) {
  VERTICES.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1])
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

const TONES: Record<string, string> = {
  plum: '#2c002a',
  lilac: '#d9c4ee',
  mint: '#b7dcc8',
  peach: '#f0c48d',
  sand: '#f6e2c4',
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
  active,
  pointer,
  reduced,
}: {
  active: number
  pointer: { x: number; y: number }
  reduced: boolean
}) {
  const group = useRef<Group>(null)
  const lines = useRef<(EdgeLine | null)[]>([])
  const nodes = useRef<Group>(null)
  const projected = useMemo(
    () => VERTICES.map(() => [0, 0, 0] as [number, number, number]),
    [],
  )

  useFrame((state) => {
    const t = reduced ? 0.35 : state.clock.elapsedTime
    const ax = t * 0.28 + active * 0.35
    const ay = t * 0.18 + pointer.x * 0.4
    const aw = t * 0.16 + active * 0.55 + pointer.y * 0.28
    const scale = 1.15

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
      group.current.rotation.y = pointer.x * 0.2 + (reduced ? 0.2 : t * 0.06)
      group.current.position.set(2.15, 0.55, -0.4)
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
          lineWidth={1.8}
          transparent
          opacity={0.28}
        />
      ))}
      <group ref={nodes}>
        {VERTICES.map((_, index) => (
          <mesh key={index}>
            <sphereGeometry args={[0.035, 10, 10]} />
            <meshBasicMaterial color="#c2412d" />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function YearStack({
  active,
  pointer,
  reduced,
  mobile,
}: {
  active: number
  pointer: { x: number; y: number }
  reduced: boolean
  mobile: boolean
}) {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const t = reduced ? 0 : state.clock.elapsedTime
    group.current.rotation.x = 0.72 + pointer.y * 0.08
    group.current.rotation.z = -0.42 + pointer.x * 0.08
    group.current.rotation.y = reduced ? -0.18 : Math.sin(t * 0.35) * 0.08 - 0.18
    group.current.position.y = mobile ? -0.15 : 0
  })

  return (
    <group ref={group} position={mobile ? [0, -0.2, 0] : [-0.35, 0, 0]}>
      {journey.map((item, index) => {
        const depth = (journey.length - 1 - index) * 0.38
        const lift = index === active ? 0.28 : 0
        const fade = index < active ? 0.38 : 1
        return (
          <RoundedBox
            key={item.year}
            args={[2.35, 2.35, 0.16]}
            radius={0.22}
            smoothness={4}
            position={[0, lift, depth]}
          >
            <meshStandardMaterial
              color={TONES[item.tone] ?? '#f6e2c4'}
              roughness={0.42}
              metalness={0.08}
              transparent
              opacity={fade}
            />
          </RoundedBox>
        )
      })}
    </group>
  )
}

function CameraRig({ pointer }: { pointer: { x: number; y: number } }) {
  useFrame((state) => {
    state.camera.position.x += (pointer.x * 0.28 - state.camera.position.x) * 0.05
    state.camera.position.y += (1.55 - pointer.y * 0.12 - state.camera.position.y) * 0.05
    state.camera.lookAt(0, 0.1, 0.4)
  })
  return null
}

export function JourneyWorld({
  active,
  pointer,
  reduced,
  mobile,
}: {
  active: number
  pointer: { x: number; y: number }
  reduced: boolean
  mobile: boolean
}) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.35] : [1, 1.8]}
      camera={{ position: [0, 1.55, mobile ? 7.4 : 6.6], fov: mobile ? 46 : 40 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} />
      <directionalLight position={[-3, 2, -2]} intensity={0.35} />
      <CameraRig pointer={pointer} />
      <YearStack active={active} pointer={pointer} reduced={reduced} mobile={mobile} />
      <Tesseract active={active} pointer={pointer} reduced={reduced} />
    </Canvas>
  )
}
