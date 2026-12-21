import { test } from 'node:test';
import assert from 'node:assert/strict';

import { parseFontFeatureSettings } from '../src/utility/parseFontFeatureSettings.js';
import { fontWeightFromStyle } from '../src/utility/fontWeightFromStyle.js';
import { variableFontWeightRange } from '../src/utility/variableFontWeightRange.js';

test('parseFontFeatureSettings accepts tags, numbers and on/off', () => {
  assert.equal(parseFontFeatureSettings("'calt', 'zero'"), '"calt" 1, "zero" 1');
  assert.equal(parseFontFeatureSettings('"ss01" 2'), '"ss01" 2');
  assert.equal(parseFontFeatureSettings("'liga' off, 'dlig' ON"), '"liga" 0, "dlig" 1');
});

test('parseFontFeatureSettings treats empty input as normal', () => {
  assert.equal(parseFontFeatureSettings(''), 'normal');
  assert.equal(parseFontFeatureSettings('   '), 'normal');
  assert.equal(parseFontFeatureSettings('normal'), 'normal');
  assert.equal(parseFontFeatureSettings(undefined), 'normal');
});

test('parseFontFeatureSettings rejects invalid input', () => {
  assert.equal(parseFontFeatureSettings('liga'), false);
  assert.equal(parseFontFeatureSettings("'ligature'"), false);
  assert.equal(parseFontFeatureSettings("'liga' maybe"), false);
  assert.equal(parseFontFeatureSettings("'calt', liga"), false);
});

test('fontWeightFromStyle reads style names with any separators', () => {
  const cases = {
    'Thin': '100',
    'Hairline': '100',
    'Extra Light': '200',
    'ExtraLight Italic': '200',
    'Ultra-Light': '200',
    'Light': '300',
    'Regular': '400',
    'Italic': '400',
    'Book': '400',
    'Medium': '500',
    'Semi Bold': '600',
    'Demi_Bold': '600',
    'Bold Italic': '700',
    'Extra Bold': '800',
    'Black': '900',
    'Heavy': '900'
  };

  for (const [style, weight] of Object.entries(cases)) {
    assert.equal(fontWeightFromStyle(style), weight, style);
  }
});

// A minimal sfnt file: offset table, one table record and an fvar table with
// the given axes.
const fontWithAxes = (axes) => {
  const fvarOffset = 12 + 16;
  const axisSize = 20;
  const bytes = new Uint8Array(fvarOffset + 16 + axes.length * axisSize);
  const view = new DataView(bytes.buffer);
  const writeTag = (offset, tag) => [...tag].forEach((char, index) => { bytes[offset + index] = char.charCodeAt(0); });

  view.setUint32(0, 0x00010000);
  view.setUint16(4, 1);
  writeTag(12, 'fvar');
  view.setUint32(12 + 8, fvarOffset);
  view.setUint32(12 + 12, bytes.length - fvarOffset);

  view.setUint16(fvarOffset, 1);
  view.setUint16(fvarOffset + 4, 16);
  view.setUint16(fvarOffset + 8, axes.length);
  view.setUint16(fvarOffset + 10, axisSize);

  axes.forEach(([tag, min, max], index) => {
    const axis = fvarOffset + 16 + index * axisSize;
    writeTag(axis, tag);
    view.setInt32(axis + 4, min * 65536);
    view.setInt32(axis + 8, min * 65536);
    view.setInt32(axis + 12, max * 65536);
  });

  return bytes;
};

test('variableFontWeightRange reads the wght axis', () => {
  assert.deepEqual(variableFontWeightRange(fontWithAxes([['wght', 100, 900]])), [100, 900]);
  assert.deepEqual(variableFontWeightRange(fontWithAxes([['wdth', 75, 100], ['wght', 300, 800]])), [300, 800]);
});

test('variableFontWeightRange returns false for other files', () => {
  assert.equal(variableFontWeightRange(fontWithAxes([['wdth', 75, 100]])), false);
  assert.equal(variableFontWeightRange(new Uint8Array(12)), false);
  assert.equal(variableFontWeightRange(new Uint8Array(3)), false);
  assert.equal(variableFontWeightRange(new TextEncoder().encode('ttcf and more bytes')), false);
});
