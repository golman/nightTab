// CSS font-weight for a local font style name such as "Semi Bold Italic".
export const fontWeightFromStyle = (style) => {
  // "Extra Light", "Semi-Bold" and "ExtraLight" all mean the same weight.
  const value = style.toLowerCase().replace(/[\s_-]/g, '');

  if (value.includes('thin') || value.includes('hairline')) { return '100'; }
  if (value.includes('extralight') || value.includes('ultralight')) { return '200'; }
  if (value.includes('light')) { return '300'; }
  if (value.includes('semibold') || value.includes('demibold')) { return '600'; }
  if (value.includes('extrabold') || value.includes('ultrabold')) { return '800'; }
  if (value.includes('black') || value.includes('heavy')) { return '900'; }
  if (value.includes('bold')) { return '700'; }
  if (value.includes('medium')) { return '500'; }

  return '400';
};
