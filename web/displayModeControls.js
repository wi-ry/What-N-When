(function attachDisplayModeControls(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.WhatNWhenDisplayModeControls = api;
}(globalThis, () => ({
  getVisibleMode(options) {
    // Desktop double-click is the master switch for all desktop toggle controls.
    if (options?.toggleOnDesktopDoubleClick !== true) return null;
    if (options?.showDisplayModeControls === false) return null;

    return options?.desktopToggleAction === 'transparent' ? 'transparent' : 'hide';
  },
})));
