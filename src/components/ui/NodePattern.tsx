/** Decorative connected-nodes network motif. Colour via `text-*` (uses currentColor). */
const NODES: [number, number][] = [
  [40, 60], [160, 30], [290, 90], [420, 40], [560, 110], [680, 50],
  [90, 190], [230, 220], [370, 180], [500, 250], [640, 200], [740, 280],
  [30, 330], [180, 350], [320, 320], [460, 380], [600, 350], [720, 420],
]
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [1, 7], [2, 8], [3, 8], [4, 9], [5, 10],
  [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [6, 12], [7, 13], [8, 14], [9, 15], [10, 16],
  [11, 17], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17],
]
const ACCENT = new Set([4, 8, 13])

export default function NodePattern({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 780 460" fill="none" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="1">
        {EDGES.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
        ))}
      </g>
      {NODES.map(([x, y], i) =>
        ACCENT.has(i) ? (
          <circle key={i} cx={x} cy={y} r="5" fill="#06B6D4" fillOpacity=".7" />
        ) : (
          <circle key={i} cx={x} cy={y} r="3.5" fill="currentColor" />
        ),
      )}
    </svg>
  )
}
