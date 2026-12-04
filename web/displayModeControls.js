(function attachDisplayModeControls(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.WhatNWhenDisplayModeControls = api;
}(globalThis, () => ({
  getVisibleMode(options) {
    if (!options.showDisplayModeControls) return null;
    return options.desktopToggleAction === 'transparent' ? 'transparent' : 'hide';
  },
})));
