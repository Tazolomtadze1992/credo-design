type Rgb = [number, number, number];

function parseHex(hex: string): [...Rgb, number] {
  let value = hex.replace('#', '');
  if (value.length < 6) value = [...value].map(digit => digit + digit).join('');
  const channel = (at: number) => parseInt(value.slice(at, at + 2), 16);
  return [channel(0), channel(2), channel(4), value.length >= 8 ? channel(6) / 255 : 1];
}

function over(top: string, bottom: string): Rgb {
  const [r, g, b, alpha] = parseHex(top);
  const under = parseHex(bottom);
  return [r, g, b].map((channel, index) => Math.round(channel * alpha + under[index] * (1 - alpha))) as Rgb;
}

const toHex = (rgb: Rgb) => `#${rgb.map(channel => channel.toString(16).padStart(2, '0')).join('')}`;

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map(channel => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio. See-through colours are flattened first. */
export function contrast(foreground: string, background: string) {
  const base = over(background, '#ffffff');
  const a = luminance(over(foreground, toHex(base)));
  const b = luminance(base);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** Black or white, whichever reads better on a swatch. Swatches lie on white, like cards in the app. */
export function inkOn(color: string) {
  return contrast('#111111', color) >= contrast('#ffffff', color) ? '#111' : '#fff';
}
