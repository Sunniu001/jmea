interface SohraiVillageSvgProps {
  className?: string;
}

/**
 * Exact supplied Sohrai village mural PNG (/assets/sohrai-village.png, 1024x341)
 * separated into masked/clipped SVG layers so the geometric border, fence, hut,
 * and deer legs remain completely static while the deer (head/neck, body, tail)
 * and grass tufts animate with subtle, independent organic motion.
 */
export function SohraiVillageSvg({ className = '' }: SohraiVillageSvgProps) {
  return (
    <svg
      viewBox="0 0 1024 341"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Animated Sohrai folk-art village mural"
    >
      <defs>
        {/* Mask out animated regions from the static base (border, fence, hut, deer legs) */}
        <mask id="village-static-mask">
          <rect x="0" y="0" width="1024" height="341" fill="white" />
          {/* Deer head, neck & antlers */}
          <rect x="576" y="50" width="175" height="96" fill="black" />
          {/* Deer body torso */}
          <rect x="622" y="142" width="122" height="54" fill="black" />
          {/* Deer tail */}
          <rect x="742" y="150" width="32" height="50" fill="black" />
          {/* Grass tuft between hut and deer */}
          <rect x="550" y="185" width="66" height="48" fill="black" />
          {/* Grass tuft right of deer */}
          <rect x="760" y="185" width="52" height="48" fill="black" />
          {/* Far-right grass tuft */}
          <rect x="815" y="180" width="72" height="53" fill="black" />
        </mask>

        <clipPath id="village-deer-head-clip">
          <rect x="576" y="50" width="175" height="96" />
        </clipPath>

        <clipPath id="village-deer-body-clip">
          <rect x="622" y="142" width="122" height="54" />
        </clipPath>

        <clipPath id="village-deer-tail-clip">
          <rect x="742" y="150" width="32" height="50" />
        </clipPath>

        <clipPath id="village-grass-1-clip">
          <rect x="550" y="185" width="66" height="48" />
        </clipPath>

        <clipPath id="village-grass-2-clip">
          <rect x="760" y="185" width="52" height="48" />
        </clipPath>

        <clipPath id="village-grass-3-clip">
          <rect x="815" y="180" width="72" height="53" />
        </clipPath>
      </defs>

      {/* 1. Completely Static Base: Geometric border, fence, hut, and grounded deer legs */}
      <image
        href="/assets/sohrai-village.png"
        width="1024"
        height="341"
        mask="url(#village-static-mask)"
      />

      {/* 2. Grass Tufts (Subtle breeze sway anchored at baseline y=233) */}
      <g clipPath="url(#village-grass-1-clip)">
        <g className="sohrai-anim sohrai-grass-1" style={{ transformOrigin: '57% 68%' }}>
          <image href="/assets/sohrai-village.png" width="1024" height="341" />
        </g>
      </g>

      <g clipPath="url(#village-grass-2-clip)">
        <g className="sohrai-anim sohrai-grass-2" style={{ transformOrigin: '77% 68%' }}>
          <image href="/assets/sohrai-village.png" width="1024" height="341" />
        </g>
      </g>

      <g clipPath="url(#village-grass-3-clip)">
        <g className="sohrai-anim sohrai-grass-1" style={{ transformOrigin: '83% 68%' }}>
          <image href="/assets/sohrai-village.png" width="1024" height="341" />
        </g>
      </g>

      {/* 3. Deer Tail (Occasional gentle sway) */}
      <g clipPath="url(#village-deer-tail-clip)">
        <g className="sohrai-anim sohrai-deer-tail" style={{ transformOrigin: '72.6% 45.5%' }}>
          <image href="/assets/sohrai-village.png" width="1024" height="341" />
        </g>
      </g>

      {/* 4. Deer Body Torso (Subtle breathing) */}
      <g clipPath="url(#village-deer-body-clip)">
        <g className="sohrai-anim sohrai-deer-body" style={{ transformOrigin: '67% 55%' }}>
          <image href="/assets/sohrai-village.png" width="1024" height="341" />
        </g>
      </g>

      {/* 5. Deer Neck, Head & Antlers (Slow calm tilt/nod) */}
      <g clipPath="url(#village-deer-head-clip)">
        <g className="sohrai-anim sohrai-deer-head" style={{ transformOrigin: '62.5% 42.5%' }}>
          <image href="/assets/sohrai-village.png" width="1024" height="341" />
        </g>
      </g>
    </svg>
  );
}
