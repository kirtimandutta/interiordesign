export const TOTAL_FRAMES = 300;
export const FRAME_PATH = (index: number) =>
  `/frames/frame_${String(index + 1).padStart(4, "0")}.webp`;
export const SCROLL_HEIGHT_VH = 600;
export const MOBILE_BREAKPOINT = 768;
/** On mobile, step through frames to keep scroll fluid */
export const MOBILE_FRAME_STEP = 2;
