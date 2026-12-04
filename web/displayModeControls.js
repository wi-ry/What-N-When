(function attachDisplayModeControls(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.WhatNWhenDisplayModeControls = api;
}(globalThis, () => ({
  getVisibleMode(options) {
    // Only suppress the control when the user explicitly disabled it.
    // Missing/older option payloads should not make both toolbar buttons vanish.
    if (options?.showDisplayModeControls === false) return null;

    // Hide is the persisted default. Fall back to it if an unexpected value
    // arrives rather than hiding both controls.
    return options?.desktopToggleAction === 'transparent' ? 'transparent' : 'hide';
  },
})));
