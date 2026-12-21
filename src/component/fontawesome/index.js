import './index.css';

// The icon catalog is large and only needed when searching for an icon, so it
// is split into its own chunk and loaded on first use.
let catalog = false;

export const fontawesome = {
  load: () => {
    if (!catalog) {
      catalog = import(/* webpackChunkName: "icon-catalog" */ './catalog').then((module) => module.iconCatalog);
    }

    return catalog;
  }
};
