import { acrid } from './acrid';
import { aerial } from './aerial';
import { app } from './app';
import { accents, alabaster, catppuccin, dracula, duxLabs, everforest, github, gruvbox, kanagawa, oneDarkPro, rosePine, solarized, tokyoNight } from './community';
import { azure } from './azure';
import { bean } from './bean';
import { black } from './black';
import { comet } from './comet';
import { corsair } from './corsair';
import { dash } from './dash';
import { deco } from './deco';
import { earthquake } from './earthquake';
import { funkadelic } from './funkadelic';
import { grimm } from './grimm';
import { hive } from './hive';
import { hypnos } from './hypnos';
import { infrared } from './infrared';
import { kapow } from './kapow';
import { koto } from './koto';
import { lex } from './lex';
import { macaroon } from './macaroon';
import { marker } from './marker';
import { midnight } from './midnight';
import { mint } from './mint';
import { neon } from './neon';
import { nord } from './nord';
import { obsidian } from './obsidian';
import { origin } from './origin';
import { outrun } from './outrun';
import { pepper } from './pepper';
import { point } from './point';
import { pumpkin } from './pumpkin';
import { replica } from './replica';
import { rumble } from './rumble';
import { savage } from './savage';
import { scoria } from './scoria';
import { snow } from './snow';
import { sol } from './sol';
import { steel } from './steel';
import { stria } from './stria';
import { terra } from './terra';
import { trine } from './trine';
import { umbra } from './umbra';
import { vanadium } from './vanadium';
import { viper } from './viper';
import { white } from './white';

const themePreset = {};

const sortByName = (themes) => themes.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

const makeFamily = (id, name, presets, defaults = {}) => {
  const variants = { dark: [], light: [] };

  ['dark', 'light'].forEach((style) => {
    const presetList = Array.isArray(presets.variants[style]) ? presets.variants[style] : [presets.variants[style]];

    presetList.filter(Boolean).forEach((preset) => {
      let variantName = preset.name.replace(name, '').trim();
      variantName = variantName.replace(/^(Dark|Light)\s+/i, '');

      if (!variantName) {
        if (name === 'Tokyo Night') {
          variantName = 'Night';
        } else if (name === 'Rosé Pine') {
          variantName = 'Main';
        } else {
          variantName = 'Default';
        }
      }

      // Strip diacritics so that "Frappé" becomes "frappe".
      const variantId = variantName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-') || style;

      variants[style].push({ id: variantId, name: variantName, data: preset });
    });
  });

  variants.dark = sortByName(variants.dark);
  variants.light = sortByName(variants.light);

  return { id, name, variants, defaults, accents: accents[id] };
};

themePreset.getCommunity = () => {
  return sortByName([
    makeFamily('alabaster', 'Alabaster', alabaster),
    makeFamily('catppuccin', 'Catppuccin', { variants: { dark: catppuccin.filter(preset => preset.style === 'dark'), light: catppuccin.filter(preset => preset.style === 'light') } }, { dark: 'mocha', light: 'latte' }),
    makeFamily('dracula', 'Dracula / Alucard', dracula),
    makeFamily('dux-labs', 'Dux Labs', duxLabs),
    makeFamily('everforest', 'Everforest', { variants: { dark: everforest.filter(preset => preset.style === 'dark'), light: everforest.filter(preset => preset.style === 'light') } }, { dark: 'medium', light: 'medium' }),
    makeFamily('github', 'GitHub', github),
    makeFamily('gruvbox', 'Gruvbox', gruvbox),
    makeFamily('kanagawa', 'Kanagawa', { variants: { dark: kanagawa.filter(preset => preset.style === 'dark'), light: kanagawa.filter(preset => preset.style === 'light') } }, { dark: 'wave', light: 'lotus' }),
    makeFamily('one-dark-pro', 'One Dark Pro', oneDarkPro),
    makeFamily('rose-pine', 'Rosé Pine', { variants: { dark: rosePine.filter(preset => preset.style === 'dark'), light: rosePine.filter(preset => preset.style === 'light') } }, { dark: 'main', light: 'dawn' }),
    makeFamily('solarized', 'Solarized', solarized),
    makeFamily('tokyo-night', 'Tokyo Night', { variants: { dark: tokyoNight.filter(preset => preset.style === 'dark'), light: tokyoNight.filter(preset => preset.style === 'light') } }, { dark: 'night', light: 'day' }),
  ]);
};

themePreset.getLegacy = () => {
  return sortByName([
    app,
    black,
    white,
    acrid,
    aerial,
    azure,
    bean,
    comet,
    corsair,
    dash,
    deco,
    earthquake,
    funkadelic,
    grimm,
    hive,
    hypnos,
    infrared,
    kapow,
    koto,
    lex,
    macaroon,
    marker,
    midnight,
    mint,
    neon,
    nord,
    obsidian,
    origin,
    outrun,
    pepper,
    point,
    pumpkin,
    replica,
    rumble,
    savage,
    scoria,
    snow,
    sol,
    steel,
    stria,
    terra,
    trine,
    umbra,
    vanadium,
    viper
  ]);
};

export { themePreset };
