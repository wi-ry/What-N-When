const test = require('node:test');
const assert = require('node:assert/strict');
const { getVisibleMode } = require('../web/displayModeControls.js');

test('shows only Hide when Hide is the configured action', () => {
  assert.equal(getVisibleMode({
    showDisplayModeControls: true,
    desktopToggleAction: 'hide',
  }), 'hide');
});

test('shows only Transparent when Transparent is the configured action', () => {
  assert.equal(getVisibleMode({
    showDisplayModeControls: true,
    desktopToggleAction: 'transparent',
  }), 'transparent');
});

test('hides the display control when toolbar controls are disabled', () => {
  assert.equal(getVisibleMode({
    showDisplayModeControls: false,
    desktopToggleAction: 'transparent',
  }), null);
});

test('defaults to Hide when the action is missing', () => {
  assert.equal(getVisibleMode({ showDisplayModeControls: true }), 'hide');
});

test('does not hide controls when the options payload is incomplete', () => {
  assert.equal(getVisibleMode({ desktopToggleAction: 'unexpected' }), 'hide');
  assert.equal(getVisibleMode(undefined), 'hide');
});
