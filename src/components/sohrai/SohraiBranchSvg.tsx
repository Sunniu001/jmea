interface SohraiBranchSvgProps {
  className?: string;
}

/**
 * Upper-left Sohrai tree branch decoration.
 * Main root stem remains anchored while sub-branches and individual leaves
 * sway independently with staggered, organic timings.
 */
export function SohraiBranchSvg({ className = '' }: SohraiBranchSvgProps) {
  const fill = '#72290d';

  return (
    <svg
      viewBox="0 0 240 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stationary main trunk/stem anchored at lower-left edge */}
      <path
        d="M-8 214 C16 176, 46 142, 82 114 C108 94, 128 76, 148 56"
        stroke={fill}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M-4 198 C12 174, 24 156, 36 142"
        stroke={fill}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Upper-left ascending branch group */}
      <g className="sohrai-anim sohrai-branch-a">
        <path
          d="M52 138 C46 106, 52 72, 68 38"
          stroke={fill}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M54 96 C38 82, 26 74, 16 68"
          stroke={fill}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <g className="sohrai-anim sohrai-leaf-1">
          <path d="M68 38 C60 22, 66 8, 74 4 C78 16, 76 28, 68 38 Z" fill={fill} />
          <path d="M68 38 C82 28, 92 18, 94 10 C84 14, 74 24, 68 38 Z" fill={fill} />
        </g>
        <g className="sohrai-anim sohrai-leaf-2">
          <path d="M54 68 C42 54, 38 42, 42 32 C50 40, 54 54, 54 68 Z" fill={fill} />
          <path d="M58 64 C70 54, 82 50, 88 52 C80 62, 70 66, 58 64 Z" fill={fill} />
        </g>
        <g className="sohrai-anim sohrai-leaf-3">
          <path d="M16 68 C4 60, 0 48, 4 40 C12 46, 18 56, 16 68 Z" fill={fill} />
          <path d="M26 76 C14 78, 6 86, 4 94 C14 92, 22 86, 26 76 Z" fill={fill} />
          <path d="M36 84 C34 68, 36 58, 42 52 C44 62, 42 74, 36 84 Z" fill={fill} />
        </g>
      </g>

      {/* Mid-crown branch group */}
      <g className="sohrai-anim sohrai-branch-c">
        <path
          d="M112 90 C124 66, 146 44, 174 26"
          stroke={fill}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M138 66 C132 46, 134 28, 142 16"
          stroke={fill}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <g className="sohrai-anim sohrai-leaf-2">
          <path d="M174 26 C182 12, 194 6, 204 8 C196 20, 186 26, 174 26 Z" fill={fill} />
          <path d="M172 28 C166 14, 168 2, 176 -2 C180 10, 178 20, 172 28 Z" fill={fill} />
        </g>
        <g className="sohrai-anim sohrai-leaf-1">
          <path d="M142 16 C132 4, 134 -6, 142 -10 C148 0, 148 10, 142 16 Z" fill={fill} />
          <path d="M148 44 C160 32, 174 28, 182 32 C174 42, 162 46, 148 44 Z" fill={fill} />
          <path d="M126 76 C112 64, 108 50, 112 40 C120 50, 126 62, 126 76 Z" fill={fill} />
        </g>
      </g>

      {/* Lower-right extending branch group */}
      <g className="sohrai-anim sohrai-branch-b">
        <path
          d="M92 124 C126 122, 162 126, 194 142"
          stroke={fill}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M136 125 C154 110, 172 100, 190 94"
          stroke={fill}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <g className="sohrai-anim sohrai-leaf-3">
          <path d="M194 142 C208 134, 222 136, 228 144 C216 150, 204 148, 194 142 Z" fill={fill} />
          <path d="M190 144 C200 156, 206 168, 202 178 C192 170, 188 156, 190 144 Z" fill={fill} />
        </g>
        <g className="sohrai-anim sohrai-leaf-1">
          <path d="M190 94 C202 82, 216 78, 224 84 C214 94, 202 98, 190 94 Z" fill={fill} />
          <path d="M168 106 C166 90, 172 78, 180 74 C184 86, 180 98, 168 106 Z" fill={fill} />
        </g>
        <g className="sohrai-anim sohrai-leaf-2">
          <path d="M134 128 C126 144, 128 158, 136 164 C142 152, 140 138, 134 128 Z" fill={fill} />
          <path d="M158 132 C158 148, 164 160, 174 164 C174 150, 168 138, 158 132 Z" fill={fill} />
          <path d="M106 134 C94 148, 92 162, 98 170 C106 160, 110 146, 106 134 Z" fill={fill} />
        </g>
      </g>
    </svg>
  );
}
