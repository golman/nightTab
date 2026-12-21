// Weight range of a variable font, read from the wght axis of its fvar table.
// Returns false for static fonts, font collections and unreadable files.
export const variableFontWeightRange = (bytes) => {

  try {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const tag = (offset) => String.fromCharCode(...bytes.subarray(offset, offset + 4));
    const numTables = view.getUint16(4);

    for (let i = 0; i < numTables; i++) {
      const record = 12 + i * 16;

      if (tag(record) !== 'fvar') { continue; }

      const fvar = view.getUint32(record + 8);
      const axesOffset = fvar + view.getUint16(fvar + 4);
      const axisCount = view.getUint16(fvar + 8);
      const axisSize = view.getUint16(fvar + 10);

      for (let j = 0; j < axisCount; j++) {
        const axis = axesOffset + j * axisSize;

        if (tag(axis) === 'wght') {
          return [Math.round(view.getInt32(axis + 4) / 65536), Math.round(view.getInt32(axis + 12) / 65536)];
        }
      }
    }
  } catch (error) {
    // Not an sfnt file this parser understands.
  }

  return false;

};
