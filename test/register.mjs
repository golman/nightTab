// The app imports modules without file extensions, as webpack allows.
// Node needs the extension, so try ".js" and then "/index.js".
import { registerHooks } from 'node:module';

registerHooks({
  resolve: (specifier, context, nextResolve) => {
    if (!specifier.startsWith('.') || /\.[cm]?js$/.test(specifier)) {
      return nextResolve(specifier, context);
    }

    try {
      return nextResolve(specifier + '.js', context);
    } catch {
      return nextResolve(specifier + '/index.js', context);
    }
  }
});
