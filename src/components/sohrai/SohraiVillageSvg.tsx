interface SohraiVillageSvgProps {
  className?: string;
}

/**
 * Layered Sohrai village mural illustration for the bottom-right corner.
 * Preserves traditional Jharkhand earthy-brown linework (#72290d) with:
 * - Static geometric Sohrai border, fence, hut, deer legs, and tree trunk
 * - Independent subtle animations for deer (breathing, head/neck, ear, tail),
 *   tree (branches & staggered leaves), and grass tufts.
 */
export function SohraiVillageSvg({ className = '' }: SohraiVillageSvgProps) {
  const ink = '#72290d';
  const cream = '#FBF5ED';

  // Generate 16 repeating Sohrai geometric chevron/diamond units for the static border
  const borderUnits = Array.from({ length: 16 }, (_, i) => i * 36);

  return (
    <svg
      viewBox="0 0 600 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Animated Sohrai folk-art village mural"
    >
      {/* =================================================================== */}
      {/* 1. GRASS TUFTS (Subtle breeze sway)                                 */}
      {/* =================================================================== */}
      <g className="sohrai-anim sohrai-grass-1">
        {/* Far-left grass beside fence */}
        <path
          d="M78 214 L70 194 M81 214 L78 190 M84 214 L87 192 M87 214 L95 196"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
      <g className="sohrai-anim sohrai-grass-2">
        {/* Grass between fence and hut */}
        <path
          d="M158 214 L152 197 M162 214 L161 193 M166 214 L171 198"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
      <g className="sohrai-anim sohrai-grass-1">
        {/* Grass right of hut */}
        <path
          d="M322 214 L316 198 M326 214 L326 194 M330 214 L336 199"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
      <g className="sohrai-anim sohrai-grass-2">
        {/* Grass around tree base */}
        <path
          d="M498 214 L490 194 M503 214 L501 189 M508 214 L512 191 M513 214 L522 196"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M546 214 L540 198 M550 214 L551 194 M554 214 L560 199"
          stroke={ink}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>

      {/* =================================================================== */}
      {/* 2. STATIONARY WOODEN FENCE (Left of hut)                            */}
      {/* =================================================================== */}
      <g>
        <rect x="108" y="166" width="6" height="48" rx="1.5" fill={ink} />
        <rect x="136" y="166" width="6" height="48" rx="1.5" fill={ink} />
        <rect x="96" y="176" width="58" height="4.5" rx="1" fill={ink} />
        <rect x="96" y="194" width="58" height="4.5" rx="1" fill={ink} />
      </g>

      {/* =================================================================== */}
      {/* 3. STATIONARY SOHRAI MUD HUT                                        */}
      {/* =================================================================== */}
      <g>
        {/* Hut Walls */}
        <rect x="180" y="140" width="128" height="74" fill={cream} stroke={ink} strokeWidth="3" />

        {/* Traditional Sohrai wall wave & dot bands */}
        <path
          d="M184 196 Q191 190 198 196 T212 196 T226 196"
          stroke={ink}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M262 196 Q269 190 276 196 T290 196 T304 196"
          stroke={ink}
          strokeWidth="2"
          fill="none"
        />
        <circle cx="191" cy="204" r="1.6" fill={ink} />
        <circle cx="205" cy="204" r="1.6" fill={ink} />
        <circle cx="219" cy="204" r="1.6" fill={ink} />
        <circle cx="269" cy="204" r="1.6" fill={ink} />
        <circle cx="283" cy="204" r="1.6" fill={ink} />
        <circle cx="297" cy="204" r="1.6" fill={ink} />

        {/* Left 4-pane window */}
        <rect x="194" y="156" width="24" height="24" stroke={ink} strokeWidth="2.4" fill={cream} />
        <line x1="206" y1="156" x2="206" y2="180" stroke={ink} strokeWidth="2" />
        <line x1="194" y1="168" x2="218" y2="168" stroke={ink} strokeWidth="2" />

        {/* Right 4-pane window */}
        <rect x="270" y="156" width="24" height="24" stroke={ink} strokeWidth="2.4" fill={cream} />
        <line x1="282" y1="156" x2="282" y2="180" stroke={ink} strokeWidth="2" />
        <line x1="270" y1="168" x2="294" y2="168" stroke={ink} strokeWidth="2" />

        {/* Central Doorway */}
        <rect x="232" y="162" width="24" height="52" fill={ink} />

        {/* Conical Thatched Roof */}
        <polygon points="164,142 244,74 324,142" fill={cream} stroke={ink} strokeWidth="3.2" strokeLinejoin="round" />
        {/* Radiating thatch lines */}
        <path
          d="M244 74 L178 142 M244 74 L194 142 M244 74 L210 142 M244 74 L227 142 M244 74 L244 142 M244 74 L261 142 M244 74 L278 142 M244 74 L294 142 M244 74 L310 142"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Thatch horizontal weave */}
        <path d="M198 114 L290 114 M180 130 L308 130" stroke={ink} strokeWidth="2" />
      </g>

      {/* =================================================================== */}
      {/* 4. SOHRAI DEER (Grounded, facing left, layered subtle motion)       */}
      {/* =================================================================== */}
      <g>
        {/* Grounded Legs (Static so deer never walks away) */}
        <g stroke={ink} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Far front leg */}
          <path d="M366 172 L363 193 L361 214" />
          {/* Near front leg */}
          <path d="M374 172 L374 194 L373 214" />
          {/* Far back leg */}
          <path d="M406 172 L408 193 L405 214" />
          {/* Near back leg */}
          <path d="M414 172 L419 193 L418 214" />
        </g>

        {/* Tail (Occasional gentle sway) */}
        <g className="sohrai-anim sohrai-deer-tail">
          <path
            d="M420 156 C428 152, 433 145, 431 138 C426 142, 422 148, 420 156 Z"
            fill={ink}
          />
        </g>

        {/* Body Torso (Subtle breathing expansion) */}
        <g className="sohrai-anim sohrai-deer-body">
          <path
            d="M360 156 C372 152, 394 150, 412 152 C422 153, 425 162, 420 171 C414 177, 394 177, 376 176 C363 175, 357 166, 360 156 Z"
            fill={ink}
          />
          {/* Traditional Sohrai body spots */}
          <circle cx="378" cy="161" r="2.1" fill={cream} />
          <circle cx="389" cy="159" r="2.2" fill={cream} />
          <circle cx="400" cy="161" r="2.0" fill={cream} />
          <circle cx="384" cy="168" r="1.9" fill={cream} />
          <circle cx="396" cy="168" r="2.1" fill={cream} />
          <circle cx="408" cy="166" r="1.8" fill={cream} />
        </g>

        {/* Neck, Head & Antlers (Slow, calm tilt/nod) */}
        <g className="sohrai-anim sohrai-deer-head">
          {/* Graceful neck */}
          <path
            d="M362 162 C360 147, 358 134, 355 123 L366 123 C369 135, 371 148, 373 160 Z"
            fill={ink}
          />
          {/* Head & tapered muzzle facing left */}
          <path
            d="M367 125 C365 117, 357 114, 350 117 L336 121 C334 123, 336 126, 340 126 L354 127 C360 128, 365 128, 367 125 Z"
            fill={ink}
          />
          {/* Sohrai eye */}
          <circle cx="353" cy="120.5" r="1.6" fill={cream} />

          {/* Ear (Occasional tiny ear movement) */}
          <g className="sohrai-anim sohrai-deer-ear">
            <path
              d="M362 116 C367 109, 374 107, 378 109 C374 114, 368 117, 362 116 Z"
              fill={ink}
            />
          </g>

          {/* Sweeping Sohrai Antlers */}
          <path
            d="M359 116 C362 104, 368 94, 379 86 M365 102 C360 96, 357 90, 358 84 M371 94 C377 92, 383 93, 387 96"
            stroke={ink}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M356 116 C354 104, 350 94, 344 88 M351 101 C345 98, 340 98, 337 100"
            stroke={ink}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* =================================================================== */}
      {/* 5. SOHRAI TREE (Right of deer — Static trunk, swaying branches)     */}
      {/* =================================================================== */}
      <g>
        {/* Stationary Trunk & Roots */}
        <path
          d="M474 214 C477 188, 478 156, 477 124 L486 124 C485 156, 486 188, 490 214 Z"
          fill={ink}
        />
        <path
          d="M476 214 C470 214, 464 215, 459 214 M488 214 C495 214, 501 215, 506 214"
          stroke={ink}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Left Branch Group */}
        <g className="sohrai-anim sohrai-branch-b">
          <path
            d="M478 134 C464 116, 446 102, 428 94"
            stroke={ink}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M454 112 C448 96, 444 82, 444 68"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <g className="sohrai-anim sohrai-leaf-1">
            <path d="M428 94 C416 86, 408 88, 404 94 C414 98, 422 98, 428 94 Z" fill={ink} />
            <path d="M428 94 C422 80, 424 70, 430 66 C434 76, 434 86, 428 94 Z" fill={ink} />
            <path d="M438 102 C432 114, 434 124, 440 128 C444 118, 444 108, 438 102 Z" fill={ink} />
          </g>
          <g className="sohrai-anim sohrai-leaf-2">
            <path d="M444 68 C436 56, 438 46, 444 42 C448 52, 448 60, 444 68 Z" fill={ink} />
            <path d="M444 74 C456 64, 464 62, 470 64 C464 72, 454 76, 444 74 Z" fill={ink} />
          </g>
        </g>

        {/* Center Crown Branch Group */}
        <g className="sohrai-anim sohrai-branch-c">
          <path
            d="M481 126 C481 98, 482 72, 482 44"
            stroke={ink}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M482 84 C470 70, 462 56, 458 42"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M482 80 C494 68, 502 56, 506 42"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g className="sohrai-anim sohrai-leaf-3">
            <path d="M482 44 C476 30, 478 20, 482 14 C488 22, 488 32, 482 44 Z" fill={ink} />
            <path d="M458 42 C450 30, 452 20, 458 16 C462 24, 462 34, 458 42 Z" fill={ink} />
            <path d="M506 42 C504 28, 508 18, 514 14 C516 24, 512 34, 506 42 Z" fill={ink} />
          </g>
          <g className="sohrai-anim sohrai-leaf-1">
            <path d="M466 64 C454 58, 446 60, 442 66 C452 70, 460 70, 466 64 Z" fill={ink} />
            <path d="M498 62 C508 54, 518 54, 524 60 C514 66, 506 66, 498 62 Z" fill={ink} />
          </g>
        </g>

        {/* Right Branch Group */}
        <g className="sohrai-anim sohrai-branch-a">
          <path
            d="M485 134 C502 116, 522 102, 542 94"
            stroke={ink}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M510 112 C518 96, 524 82, 526 68"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <g className="sohrai-anim sohrai-leaf-2">
            <path d="M542 94 C554 86, 564 88, 568 94 C558 98, 550 98, 542 94 Z" fill={ink} />
            <path d="M542 94 C544 80, 540 70, 534 66 C532 76, 534 86, 542 94 Z" fill={ink} />
            <path d="M528 104 C536 116, 534 126, 528 130 C524 120, 524 110, 528 104 Z" fill={ink} />
          </g>
          <g className="sohrai-anim sohrai-leaf-3">
            <path d="M526 68 C534 56, 532 46, 526 42 C522 52, 522 60, 526 68 Z" fill={ink} />
            <path d="M518 76 C508 66, 498 64, 492 68 C498 76, 508 78, 518 76 Z" fill={ink} />
          </g>
        </g>
      </g>

      {/* =================================================================== */}
      {/* 6. COMPLETELY STATIC GEOMETRIC SOHRAI BORDER                        */}
      {/* =================================================================== */}
      <g>
        {/* Top double rule */}
        <line x1="12" y1="215" x2="588" y2="215" stroke={ink} strokeWidth="3" />
        <line x1="12" y1="222" x2="588" y2="222" stroke={ink} strokeWidth="1.5" />

        {/* Repeating Sohrai zigzag & dot frieze */}
        {borderUnits.map((x) => (
          <g key={x} transform={`translate(${12 + x}, 225)`}>
            <path
              d="M0 24 L18 3 L36 24"
              stroke={ink}
              strokeWidth="2.8"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M8 24 L18 12 L28 24"
              stroke={ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="18" cy="20.5" r="2" fill={ink} />
            <circle cx="0" cy="7" r="1.8" fill={ink} />
          </g>
        ))}

        {/* Bottom double rule */}
        <line x1="12" y1="254" x2="588" y2="254" stroke={ink} strokeWidth="1.5" />
        <line x1="12" y1="261" x2="588" y2="261" stroke={ink} strokeWidth="3.2" />
      </g>
    </svg>
  );
}
