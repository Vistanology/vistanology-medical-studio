import { describe, expect, it } from 'vitest';
import { contrastRatio, readableForeground } from './color';

describe('accessible theme colors', () => {
  it('chooses a readable foreground for light and dark backgrounds', () => {
    expect(readableForeground('#081827')).toBe('#ffffff');
    expect(readableForeground('#fffdf9')).toBe('#081827');
  });

  it('keeps the selected foreground above the WCAG AA threshold', () => {
    for (const background of ['#081827', '#808080', '#fffdf9', '#a66a43', '#708346']) {
      expect(contrastRatio(background, readableForeground(background))).toBeGreaterThanOrEqual(4.5);
    }
  });
});
