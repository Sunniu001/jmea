export interface HeroSceneConfig {
  isMobile: boolean;
  dpr: number;
  emberCount: number;
  sparkCount: number;
  enableBloom: boolean;
  bloomStrength: number;
  bloomRadius: number;
  bloomThreshold: number;
}

export function detectMobile(viewportWidth: number): boolean {
  const isTouchAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
  return isTouchAgent || viewportWidth < 768;
}

export function createHeroSceneConfig(viewportWidth: number): HeroSceneConfig {
  const isMobile = detectMobile(viewportWidth);
  return {
    isMobile,
    dpr: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2),
    emberCount: isMobile ? 65 : 145,
    sparkCount: isMobile ? 10 : 24,
    enableBloom: true,
    bloomStrength: isMobile ? 0.42 : 0.55,
    bloomRadius: 0.72,
    bloomThreshold: 0.78,
  };
}
