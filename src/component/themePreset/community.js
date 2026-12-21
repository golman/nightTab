const color = (hex) => {
  const value = hex.replace('#', '');
  const rgb = {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };

  const red = rgb.r / 255;
  const green = rgb.g / 255;
  const blue = rgb.b / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = delta / (1 - Math.abs((2 * l) - 1));

    switch (max) {
      case red: h = ((green - blue) / delta) % 6; break;
      case green: h = ((blue - red) / delta) + 2; break;
      default: h = ((red - green) / delta) + 4; break;
    }

    h = Math.round(h * 60);

    if (h < 0) h += 360;
  }

  return {
    rgb,
    hsl: { h, s: Math.round(s * 100), l: Math.round(l * 100) }
  };
};

const makePreset = ({ name, background, surface, accent, text, style, fontName = 'JetBrains Mono' }) => {
  const bg = color(background);
  const panel = color(surface);
  const accentColor = color(accent);
  const foreground = color(text);

  return {
    name,
    // Shades run from the background to the text colour. The light style takes
    // the background from the end of the range, the dark style from the start.
    color: { range: { primary: { h: bg.hsl.h, s: bg.hsl.s } }, contrast: style === 'light' ? { start: foreground.hsl.l, end: bg.hsl.l } : { start: bg.hsl.l, end: foreground.hsl.l } },
    accent: accentColor,
    font: {
      display: { name: fontName, weight: 400, style: 'normal' },
      ui: { name: fontName, weight: 400, style: 'normal' }
    },
    background: {
      type: 'gradient',
      color: bg,
      gradient: { angle: 145, start: panel, end: bg },
      image: { url: '', blur: 0, grayscale: 0, scale: 100, accent: 0, opacity: 100, vignette: { opacity: 0, start: 90, end: 70 } },
      video: { url: '', blur: 0, grayscale: 0, scale: 100, accent: 0, opacity: 100, vignette: { opacity: 0, start: 90, end: 70 } }
    },
    radius: 50,
    shadow: 65,
    style,
    shade: { opacity: 10, blur: 5 },
    opacity: { general: 100 },
    layout: { color: { by: 'theme', blur: 0, opacity: 10, hsl: { h: 0, s: 0, l: 0 }, rgb: { r: 0, g: 0, b: 0 } }, divider: { size: 0 } },
    header: { color: { by: 'theme', opacity: 10, hsl: { h: 0, s: 0, l: 0 }, rgb: { r: 0, g: 0, b: 0 } }, search: { opacity: 100 } },
    bookmark: { color: { by: 'theme', opacity: 10, hsl: foreground.hsl, rgb: foreground.rgb }, item: { border: 0, opacity: 100 } },
    group: { toolbar: { opacity: 100 } },
    toolbar: { opacity: 100 }
  };
};

const makePair = (id, name, dark, light) => ({ id, name, variants: { dark, light } });

const catppuccin = [
  makePreset({ name: 'Catppuccin Latte', background: '#eff1f5', surface: '#e6e9ef', accent: '#8839ef', text: '#4c4f69', style: 'light' }),
  makePreset({ name: 'Catppuccin Frappé', background: '#303446', surface: '#292c3c', accent: '#ca9ee6', text: '#c6d0f5', style: 'dark' }),
  makePreset({ name: 'Catppuccin Macchiato', background: '#24273a', surface: '#1e2030', accent: '#c6a0f6', text: '#cad3f5', style: 'dark' }),
  makePreset({ name: 'Catppuccin Mocha', background: '#1e1e2e', surface: '#181825', accent: '#cba6f7', text: '#cdd6f4', style: 'dark' })
];

const alabaster = makePair('alabaster', 'Alabaster',
  makePreset({ name: 'Alabaster', background: '#0e1415', surface: '#293334', accent: '#cd974b', text: '#cecece', style: 'dark', fontName: 'Fira Code' }),
  makePreset({ name: 'Alabaster', background: '#f7f7f7', surface: '#f0f0f0', accent: '#007acc', text: '#000000', style: 'light', fontName: 'Fira Code' })
);

const tokyoNight = [
  makePreset({ name: 'Tokyo Night', background: '#1a1b26', surface: '#16161e', accent: '#7aa2f7', text: '#c0caf5', style: 'dark' }),
  makePreset({ name: 'Tokyo Night Storm', background: '#24283b', surface: '#1f2335', accent: '#7aa2f7', text: '#c0caf5', style: 'dark' }),
  makePreset({ name: 'Tokyo Night Moon', background: '#222436', surface: '#1e2030', accent: '#82aaff', text: '#c8d3f5', style: 'dark' }),
  makePreset({ name: 'Tokyo Night Day', background: '#e1e2e7', surface: '#d0d5e3', accent: '#2e7de9', text: '#3760bf', style: 'light' })
];

const everforest = [
  makePreset({ name: 'Everforest Dark Hard', background: '#272e33', surface: '#2e383c', accent: '#a7c080', text: '#d3c6aa', style: 'dark', fontName: 'Fira Code' }),
  makePreset({ name: 'Everforest Dark Medium', background: '#2d353b', surface: '#343f44', accent: '#a7c080', text: '#d3c6aa', style: 'dark', fontName: 'Fira Code' }),
  makePreset({ name: 'Everforest Dark Soft', background: '#333c43', surface: '#3a464c', accent: '#a7c080', text: '#d3c6aa', style: 'dark', fontName: 'Fira Code' }),
  makePreset({ name: 'Everforest Light Hard', background: '#fffbeF', surface: '#f8f5e4', accent: '#8da101', text: '#5c6a72', style: 'light', fontName: 'Fira Code' }),
  makePreset({ name: 'Everforest Light Medium', background: '#fdf6e3', surface: '#f4f0d9', accent: '#8da101', text: '#5c6a72', style: 'light', fontName: 'Fira Code' }),
  makePreset({ name: 'Everforest Light Soft', background: '#f4f0d9', surface: '#efeBD4', accent: '#8da101', text: '#5c6a72', style: 'light', fontName: 'Fira Code' })
];

const duxLabs = makePair('dux-labs', 'Dux Labs',
  makePreset({ name: 'Dux Labs', background: '#0c0a11', surface: '#14111a', accent: '#d0bcff', text: '#e9e1ee', style: 'dark', fontName: 'Fira Code' }),
  makePreset({ name: 'Dux Labs', background: '#f8f7fb', surface: '#f2eef7', accent: '#6b46c1', text: '#201a29', style: 'light', fontName: 'Fira Code' })
);

const dracula = makePair('dracula', 'Dracula / Alucard',
  makePreset({ name: 'Dracula / Alucard', background: '#282a36', surface: '#44475a', accent: '#bd93f9', text: '#f8f8f2', style: 'dark' }),
  makePreset({ name: 'Dracula / Alucard', background: '#fffbeb', surface: '#f1eee5', accent: '#644ac9', text: '#1f1f1f', style: 'light' })
);

const github = makePair('github', 'GitHub',
  makePreset({ name: 'GitHub', background: '#0d1117', surface: '#161b22', accent: '#4493f8', text: '#e6edf3', style: 'dark', fontName: 'IBM Plex Mono' }),
  makePreset({ name: 'GitHub', background: '#ffffff', surface: '#f6f8fa', accent: '#0969da', text: '#1f2328', style: 'light', fontName: 'IBM Plex Mono' })
);

const gruvbox = makePair('gruvbox', 'Gruvbox',
  makePreset({ name: 'Gruvbox', background: '#282828', surface: '#3c3836', accent: '#fabd2f', text: '#ebdbb2', style: 'dark' }),
  makePreset({ name: 'Gruvbox', background: '#fbf1c7', surface: '#ebdbb2', accent: '#af3a03', text: '#3c3836', style: 'light' })
);

const kanagawa = [
  makePreset({ name: 'Kanagawa Dragon', background: '#181616', surface: '#282727', accent: '#8ba4b0', text: '#c5c9c5', style: 'dark', fontName: 'IBM Plex Mono' }),
  makePreset({ name: 'Kanagawa Lotus', background: '#f2ecbc', surface: '#e7dba0', accent: '#4d699b', text: '#545464', style: 'light', fontName: 'IBM Plex Mono' }),
  makePreset({ name: 'Kanagawa Wave', background: '#1f1f28', surface: '#2a2a37', accent: '#7e9cd8', text: '#dcd7ba', style: 'dark', fontName: 'IBM Plex Mono' })
];

const oneDarkPro = makePair('one-dark-pro', 'One Dark Pro',
  makePreset({ name: 'One Dark Pro', background: '#282c34', surface: '#21252b', accent: '#61afef', text: '#abb2bf', style: 'dark' }),
  makePreset({ name: 'One Dark Pro', background: '#fafafa', surface: '#f0f0f0', accent: '#4078f2', text: '#383a42', style: 'light' })
);

const rosePine = [
  makePreset({ name: 'Rosé Pine', background: '#191724', surface: '#1f1d2e', accent: '#c4a7e7', text: '#e0def4', style: 'dark', fontName: 'Victor Mono' }),
  makePreset({ name: 'Rosé Pine Dawn', background: '#faf4ed', surface: '#f2e9e1', accent: '#907aa9', text: '#575279', style: 'light', fontName: 'Victor Mono' }),
  makePreset({ name: 'Rosé Pine Moon', background: '#232136', surface: '#2a273f', accent: '#c4a7e7', text: '#e0def4', style: 'dark', fontName: 'Victor Mono' })
];

const solarized = makePair('solarized', 'Solarized',
  makePreset({ name: 'Solarized', background: '#002b36', surface: '#073642', accent: '#268bd2', text: '#839496', style: 'dark', fontName: 'Source Code Pro' }),
  makePreset({ name: 'Solarized', background: '#fdf6e3', surface: '#eee8d5', accent: '#268bd2', text: '#657b83', style: 'light', fontName: 'Source Code Pro' })
);

// Official accent palettes. Colours are listed per style and variant id, in
// the order of the names. Sources: @catppuccin/palette 1.8.0,
// @rose-pine/palette 4.0.1, draculatheme.com/spec,
// ethanschoonover.com/solarized, and the theme sources: morhetz/gruvbox
// (bright colours for dark, faded for light), rebelot/kanagawa.nvim (syntax
// colours of each theme), folke/tokyonight.nvim extras, sainnhe/everforest,
// Binaryify/OneDark-Pro, Atom's one-light-syntax and @primer/primitives
// 11.10.1 (the fgColor tokens of GitHub's light and dark themes).
// The default accent is one name, or { dark, light } when the styles differ.
const makeAccents = (defaultName, names, colors) => {
  const defaults = typeof defaultName === 'string' ? { dark: defaultName, light: defaultName } : defaultName;
  const accents = { default: { dark: defaults.dark.toLowerCase(), light: defaults.light.toLowerCase() }, names: names.map((name) => ({ id: name.toLowerCase(), name })), colors: {} };

  Object.entries(colors).forEach(([style, variants]) => {
    accents.colors[style] = {};

    Object.entries(variants).forEach(([variantId, hexList]) => {
      accents.colors[style][variantId] = {};

      hexList.forEach((hex, index) => {
        accents.colors[style][variantId][accents.names[index].id] = color(hex);
      });
    });
  });

  return accents;
};

const accents = {
  catppuccin: makeAccents('Mauve',
    ['Rosewater', 'Flamingo', 'Pink', 'Mauve', 'Red', 'Maroon', 'Peach', 'Yellow', 'Green', 'Teal', 'Sky', 'Sapphire', 'Blue', 'Lavender'],
    {
      light: {
        latte: ['#dc8a78', '#dd7878', '#ea76cb', '#8839ef', '#d20f39', '#e64553', '#fe640b', '#df8e1d', '#40a02b', '#179299', '#04a5e5', '#209fb5', '#1e66f5', '#7287fd']
      },
      dark: {
        frappe: ['#f2d5cf', '#eebebe', '#f4b8e4', '#ca9ee6', '#e78284', '#ea999c', '#ef9f76', '#e5c890', '#a6d189', '#81c8be', '#99d1db', '#85c1dc', '#8caaee', '#babbf1'],
        macchiato: ['#f4dbd6', '#f0c6c6', '#f5bde6', '#c6a0f6', '#ed8796', '#ee99a0', '#f5a97f', '#eed49f', '#a6da95', '#8bd5ca', '#91d7e3', '#7dc4e4', '#8aadf4', '#b7bdf8'],
        mocha: ['#f5e0dc', '#f2cdcd', '#f5c2e7', '#cba6f7', '#f38ba8', '#eba0ac', '#fab387', '#f9e2af', '#a6e3a1', '#94e2d5', '#89dceb', '#74c7ec', '#89b4fa', '#b4befe']
      }
    }),
  'rose-pine': makeAccents('Iris',
    ['Love', 'Gold', 'Rose', 'Pine', 'Foam', 'Iris'],
    {
      dark: {
        main: ['#eb6f92', '#f6c177', '#ebbcba', '#31748f', '#9ccfd8', '#c4a7e7'],
        moon: ['#eb6f92', '#f6c177', '#ea9a97', '#3e8fb0', '#9ccfd8', '#c4a7e7']
      },
      light: {
        dawn: ['#b4637a', '#ea9d34', '#d7827e', '#286983', '#56949f', '#907aa9']
      }
    }),
  dracula: makeAccents('Purple',
    ['Cyan', 'Green', 'Orange', 'Pink', 'Purple', 'Red', 'Yellow'],
    {
      dark: { default: ['#8be9fd', '#50fa7b', '#ffb86c', '#ff79c6', '#bd93f9', '#ff5555', '#f1fa8c'] },
      light: { default: ['#036a96', '#14710a', '#a34d14', '#a3144d', '#644ac9', '#cb3a2a', '#846e15'] }
    }),
  solarized: makeAccents('Blue',
    ['Yellow', 'Orange', 'Red', 'Magenta', 'Violet', 'Blue', 'Cyan', 'Green'],
    {
      dark: { default: ['#b58900', '#cb4b16', '#dc322f', '#d33682', '#6c71c4', '#268bd2', '#2aa198', '#859900'] },
      light: { default: ['#b58900', '#cb4b16', '#dc322f', '#d33682', '#6c71c4', '#268bd2', '#2aa198', '#859900'] }
    }),
  gruvbox: makeAccents({ dark: 'Yellow', light: 'Orange' },
    ['Red', 'Orange', 'Yellow', 'Green', 'Aqua', 'Blue', 'Purple'],
    {
      dark: { default: ['#fb4934', '#fe8019', '#fabd2f', '#b8bb26', '#8ec07c', '#83a598', '#d3869b'] },
      light: { default: ['#9d0006', '#af3a03', '#b57614', '#79740e', '#427b58', '#076678', '#8f3f71'] }
    }),
  kanagawa: makeAccents('Blue',
    ['Red', 'Orange', 'Yellow', 'Green', 'Aqua', 'Blue', 'Violet', 'Pink'],
    {
      dark: {
        wave: ['#e46876', '#ffa066', '#e6c384', '#98bb6c', '#7aa89f', '#7e9cd8', '#957fb8', '#d27e99'],
        dragon: ['#c4746e', '#b6927b', '#c4b28a', '#8a9a7b', '#8ea4a2', '#8ba4b0', '#8992a7', '#a292a3']
      },
      light: {
        lotus: ['#c84053', '#cc6d00', '#77713f', '#6f894e', '#597b75', '#4d699b', '#624c83', '#b35b79']
      }
    }),
  'tokyo-night': makeAccents('Blue',
    ['Red', 'Orange', 'Yellow', 'Green', 'Teal', 'Cyan', 'Blue', 'Magenta', 'Purple'],
    {
      dark: {
        night: ['#f7768e', '#ff9e64', '#e0af68', '#9ece6a', '#1abc9c', '#7dcfff', '#7aa2f7', '#bb9af7', '#9d7cd8'],
        storm: ['#f7768e', '#ff9e64', '#e0af68', '#9ece6a', '#1abc9c', '#7dcfff', '#7aa2f7', '#bb9af7', '#9d7cd8'],
        moon: ['#ff757f', '#ff966c', '#ffc777', '#c3e88d', '#4fd6be', '#86e1fc', '#82aaff', '#c099ff', '#fca7ea']
      },
      light: {
        day: ['#f52a65', '#b15c00', '#8c6c3e', '#587539', '#118c74', '#007197', '#2e7de9', '#9854f1', '#7847bd']
      }
    }),
  everforest: makeAccents('Green',
    ['Red', 'Orange', 'Yellow', 'Green', 'Aqua', 'Blue', 'Purple'],
    {
      // The accent colours do not depend on the background contrast.
      dark: Object.fromEntries(['hard', 'medium', 'soft'].map((variant) => [variant, ['#e67e80', '#e69875', '#dbbc7f', '#a7c080', '#83c092', '#7fbbb3', '#d699b6']])),
      light: Object.fromEntries(['hard', 'medium', 'soft'].map((variant) => [variant, ['#f85552', '#f57d26', '#dfa000', '#8da101', '#35a77c', '#3a94c5', '#df69ba']]))
    }),
  'one-dark-pro': makeAccents('Blue',
    ['Red', 'Orange', 'Yellow', 'Green', 'Cyan', 'Blue', 'Purple'],
    {
      dark: { default: ['#e06c75', '#d19a66', '#e5c07b', '#98c379', '#56b6c2', '#61afef', '#c678dd'] },
      light: { default: ['#e45649', '#b76b01', '#cb7701', '#50a14f', '#0184bc', '#4078f2', '#a626a4'] }
    }),
  // Primer tokens: danger, severe, attention, success, accent, done, sponsors.
  github: makeAccents('Blue',
    ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Pink'],
    {
      dark: { default: ['#f85149', '#db6d28', '#d29922', '#3fb950', '#4493f8', '#ab7df8', '#db61a2'] },
      light: { default: ['#d1242f', '#bc4c00', '#9a6700', '#1a7f37', '#0969da', '#8250df', '#bf3989'] }
    })
};

export { accents, alabaster, catppuccin, dracula, duxLabs, everforest, github, gruvbox, kanagawa, oneDarkPro, rosePine, solarized, tokyoNight };
