import { trimString } from './trimString';
import { isValidString } from './isValidString';

// CSS font-feature-settings from the user's input. Returns false when the
// input cannot be parsed, and 'normal' when it is empty.
export const parseFontFeatureSettings = (value) => {
  const settings = trimString(value);

  if (!isValidString(settings) || settings.toLowerCase() === 'normal') {
    return 'normal';
  }

  const features = settings.split(',').map((item) => {
    const match = trimString(item).match(/^["']([a-zA-Z0-9]{4})["'](?:\s+([0-9]+|on|off))?$/i);

    if (!match) {
      return false;
    }

    const featureValue = { on: 1, off: 0 }[(match[2] || 'on').toLowerCase()] ?? match[2];

    return `"${match[1]}" ${featureValue}`;
  });

  // Invalid input is reported as false so the field can show an error.
  if (features.some((item) => item === false)) {
    return false;
  }

  return features.join(', ');
};
