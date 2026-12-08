const test = require('node:test');
const assert = require('node:assert/strict');
const { getVisibleMode } = require('../web/displayModeControls.js');

test('shows only Hide when Hide is the configured action', () => {
  assert.equal(getVisibleMode({
    toggleOnDesktopDoubleClick: true,
    showDisplayModeControls: true,
    desktopToggleAction: 'hide',
  }), 'hide');
});

test('shows only Transparent when Transparent is the configured action', () => {
  assert.equal(getVisibleMode({
    toggleOnDesktopDoubleClick: true,
    showDisplayModeControls: true,
    desktopToggleAction: 'transparent',
  }), 'transparent');
});

test('hides the display control when toolbar controls are disabled', () => {
  assert.equal(getVisibleMode({
    toggleOnDesktopDoubleClick: true,
    showDisplayModeControls: false,
    desktopToggleAction: 'transparent',
  }), null);
});

test('defaults to Hide when the action is missing', () => {
  assert.equal(getVisibleMode({ toggleOnDesktopDoubleClick: true, showDisplayModeControls: true }), 'hide');
});

test('does not hide controls when the options payload is incomplete', () => {
  assert.equal(getVisibleMode({ toggleOnDesktopDoubleClick: true, desktopToggleAction: 'unexpected' }), 'hide');
  assert.equal(getVisibleMode(undefined), null);
});

test('places the selected display control immediately before Settings in the title bar', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '../web/index.html'), 'utf8');
  const hide = html.indexOf('id="hide-mode-btn"');
  const transparent = html.indexOf('id="transparent-mode-btn"');
  const settings = html.indexOf('id="options-btn"');

  assert.notEqual(hide, -1);
  assert.notEqual(transparent, -1);
  assert.notEqual(settings, -1);
  const close = html.indexOf('id="close-btn"');
  const refresh = html.indexOf('id="refresh-btn"');
  assert.notEqual(close, -1);
  assert.notEqual(refresh, -1);
  assert.ok(hide < transparent && transparent < settings && settings < refresh && refresh < close);
});

test('anchors all title bar controls together on the right', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '../web/index.html'), 'utf8');

  assert.match(html, /#titlebar-actions\s*\{[^}]*margin-left:\s*auto;/);
  assert.match(html, /<div id="titlebar-actions">[\s\S]*id="hide-mode-btn"[\s\S]*id="transparent-mode-btn"[\s\S]*id="options-btn"[\s\S]*id="refresh-btn"[\s\S]*id="close-btn"[\s\S]*<\/div>/);
});

test('hides all display controls when desktop double-click toggle is disabled', () => {
  assert.equal(getVisibleMode({
    toggleOnDesktopDoubleClick: false,
    showDisplayModeControls: true,
    desktopToggleAction: 'hide',
  }), null);
  assert.equal(getVisibleMode({
    toggleOnDesktopDoubleClick: false,
    showDisplayModeControls: true,
    desktopToggleAction: 'transparent',
  }), null);
});
