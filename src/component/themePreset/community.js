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
    color: { range: { primary: { h: bg.hsl.h, s: bg.hsl.s } }, contrast: { start: bg.hsl.l, end: Math.min(accentColor.hsl.l + 25, 100) } },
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
  makePreset({ name: 'GitHub', background: '#0d1117', surface: '#161b22', accent: '#58a6ff', text: '#e6edf3', style: 'dark', fontName: 'IBM Plex Mono' }),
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

export { alabaster, catppuccin, dracula, duxLabs, everforest, github, gruvbox, kanagawa, oneDarkPro, rosePine, solarized, tokyoNight };
