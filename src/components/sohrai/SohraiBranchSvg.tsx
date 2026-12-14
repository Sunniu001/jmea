interface SohraiBranchSvgProps {
  className?: string;
}

/**
 * Exact supplied Sohrai tree branch PNG (/assets/sohrai-branch.png, 1024x935)
 * mirrored for the upper-left corner and segmented into masked/clipped SVG
 * layers so the root remains anchored while branches sway independently.
 */
export function SohraiBranchSvg({ className = '' }: SohraiBranchSvgProps) {
  return (
    <svg
      viewBox="0 0 1024 935"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Mask out animated branch regions from the static root/trunk base */}
        <mask id="branch-static-mask">
          <rect x="0" y="0" width="1024" height="935" fill="white" />
          <rect x="0" y="0" width="1024" height="440" fill="black" />
          <rect x="0" y="440" width="730" height="495" fill="black" />
        </mask>

        <clipPath id="branch-crown-clip">
          <rect x="0" y="0" width="1024" height="440" />
        </clipPath>

        <clipPath id="branch-mid-clip">
          <rect x="0" y="440" width="730" height="175" />
        </clipPath>

        <clipPath id="branch-lower-clip">
          <rect x="0" y="615" width="730" height="320" />
        </clipPath>
      </defs>

      {/* Mirror horizontally so the trunk anchors cleanly at the upper-left edge */}
      <g transform="translate(1024, 0) scale(-1, 1)">
        {/* Stationary trunk/root base */}
        <image
          href="/assets/sohrai-branch.png"
          width="1024"
          height="935"
          mask="url(#branch-static-mask)"
        />

        {/* Upper crown branch */}
        <g clipPath="url(#branch-crown-clip)">
          <g className="sohrai-anim sohrai-branch-c" style={{ transformOrigin: '73% 46%' }}>
            <image href="/assets/sohrai-branch.png" width="1024" height="935" />
          </g>
        </g>

        {/* Mid-left branch */}
        <g clipPath="url(#branch-mid-clip)">
          <g className="sohrai-anim sohrai-branch-a" style={{ transformOrigin: '72% 52%' }}>
            <image href="/assets/sohrai-branch.png" width="1024" height="935" />
          </g>
        </g>

        {/* Lower sweeping branch */}
        <g clipPath="url(#branch-lower-clip)">
          <g className="sohrai-anim sohrai-branch-b" style={{ transformOrigin: '72% 70%' }}>
            <image href="/assets/sohrai-branch.png" width="1024" height="935" />
          </g>
        </g>
      </g>
    </svg>
  );
}
