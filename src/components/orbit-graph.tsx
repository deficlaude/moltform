export function OrbitGraph() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] max-w-[450px]">
        {/* Container border */}
        <div className="absolute inset-0 rounded-full border border-grid/20" />

        {/* Dashed orbit path */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 400"
        >
          <circle
            cx="200"
            cy="200"
            r="140"
            fill="none"
            stroke="#3A3A38"
            strokeWidth="1"
            strokeDasharray="6 4"
            opacity="0.2"
          />
          {/* Connection lines to center — these rotate with the nodes */}
          <g className="animate-[orbit-spin_20s_linear_infinite]" style={{ transformOrigin: '200px 200px' }}>
            <line x1="200" y1="200" x2="200" y2="60" stroke="#3A3A38" strokeWidth="1" opacity="0.2" />
            <line x1="200" y1="200" x2="321" y2="270" stroke="#3A3A38" strokeWidth="1" opacity="0.2" />
            <line x1="200" y1="200" x2="79" y2="270" stroke="#3A3A38" strokeWidth="1" opacity="0.2" />
          </g>
        </svg>

        {/* Center node */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-forest" />

        {/* Orbiting nodes */}
        <div
          className="absolute inset-0 animate-[orbit-spin_20s_linear_infinite]"
          style={{ transformOrigin: 'center' }}
        >
          {/* Node 1 — top */}
          <div className="absolute top-[calc(50%-140px)] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-coral flex items-center justify-center">
              <span className="font-mono text-[8px] text-white font-bold">S</span>
            </div>
          </div>
          {/* Node 2 — bottom right */}
          <div className="absolute top-[calc(50%+70px)] left-[calc(50%+121px)] -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-mint flex items-center justify-center">
              <span className="font-mono text-[8px] text-forest font-bold">U</span>
            </div>
          </div>
          {/* Node 3 — bottom left */}
          <div className="absolute top-[calc(50%+70px)] left-[calc(50%-121px)] -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-gold flex items-center justify-center">
              <span className="font-mono text-[8px] text-forest font-bold">M</span>
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 mono-label text-center">
          Agent config topology
        </div>
      </div>
    </div>
  );
}
