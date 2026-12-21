import { test } from 'node:test';
import assert from 'node:assert/strict';

import { themePreset } from '../src/component/themePreset/index.js';

const families = themePreset.getCommunity().filter((item) => item.variants);
const sameColor = (a, b) => ['r', 'g', 'b'].every((channel) => a.rgb[channel] === b.rgb[channel]);

test('every community family has variants with unique plain ids', () => {
  assert.ok(families.length > 0);

  for (const family of families) {
    for (const style of ['dark', 'light']) {
      const ids = family.variants[style].map((variant) => variant.id);

      assert.ok(ids.length > 0, `${family.id} ${style}`);
      assert.equal(new Set(ids).size, ids.length, `${family.id} ${style} duplicate ids`);
      ids.forEach((id) => assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${family.id} ${style} ${id}`));
      family.variants[style].forEach((variant) => assert.equal(variant.data.style, style, `${family.id} ${variant.id}`));
    }
  }
});

test('family default variants exist', () => {
  for (const family of families) {
    for (const [style, id] of Object.entries(family.defaults)) {
      assert.ok(family.variants[style].some((variant) => variant.id === id), `${family.id} ${style} ${id}`);
    }
  }
});

test('accent palettes cover every variant and name', () => {
  for (const family of families.filter((item) => item.accents)) {
    const names = family.accents.names.map((name) => name.id);

    for (const style of ['dark', 'light']) {
      assert.ok(names.includes(family.accents.default[style]), `${family.id} default ${style}`);

      for (const variant of family.variants[style]) {
        const palette = family.accents.colors[style]?.[variant.id];

        assert.ok(palette, `${family.id} ${style} ${variant.id} has no palette`);
        assert.deepEqual(Object.keys(palette), names, `${family.id} ${style} ${variant.id}`);
      }
    }
  }
});

test('the default accent is the variant\'s own accent', () => {
  for (const family of families.filter((item) => item.accents)) {
    for (const style of ['dark', 'light']) {
      for (const variant of family.variants[style]) {
        const accent = family.accents.colors[style][variant.id][family.accents.default[style]];

        assert.ok(sameColor(accent, variant.data.accent), `${family.id} ${style} ${variant.id}`);
      }
    }
  }
});

test('light variants shade from text to background, dark from background to text', () => {
  for (const family of families) {
    for (const variant of family.variants.light) {
      assert.ok(variant.data.color.contrast.start < variant.data.color.contrast.end, `${family.id} ${variant.id} light`);
    }

    for (const variant of family.variants.dark) {
      assert.ok(variant.data.color.contrast.start < variant.data.color.contrast.end, `${family.id} ${variant.id} dark`);
    }
  }
});
