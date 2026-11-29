const LIGHT = '#ffffff';
const DARK = '#081827';

function luminance(hex: string) {
  const channels = hex.replace('#', '').match(/.{2}/g)?.map((channel) => Number.parseInt(channel, 16) / 255) ?? [0, 0, 0];
  const [red, green, blue] = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrastRatio(first: string, second: string) {
  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  return (Math.max(firstLuminance, secondLuminance) + 0.05) / (Math.min(firstLuminance, secondLuminance) + 0.05);
}

export function readableForeground(background: string) {
  const lightContrast = contrastRatio(background, LIGHT);
  const darkContrast = contrastRatio(background, DARK);
  if (lightContrast >= 4.5) return LIGHT;
  if (darkContrast >= 4.5) return DARK;
  return '#000000';
}
