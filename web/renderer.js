const RESIZE_DIRECTION = {
  right: 'East',
  left: 'West',
  top: 'North',
  bottom: 'South',
  'top-right': 'NorthEast',
  'top-left': 'NorthWest',
  'bottom-right': 'SouthEast',
  'bottom-left': 'SouthWest',
};

const appWindow = window.__TAURI__.window.getCurrentWindow();
const invoke = window.__TAURI__.core.invoke;

// Runs a backend command and logs failures instead of dropping them silently.
function call(command, args) {
  return invoke(command, args).catch((error) => {
    console.error(`${command} failed:`, error);
  });
}

async function initDevBadge() {
  try {
    if (await invoke('is_debug_build')) {
      document.body.classList.add('dev-build');
    }
  } catch (e) {
    console.error('Failed to check debug build status:', e);
  }
}

initDevBadge();

document.querySelectorAll('.resize-handle').forEach((handle) => {
  handle.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    const direction = RESIZE_DIRECTION[handle.dataset.edge];
    if (!direction) {
      console.error('Unknown resize edge:', handle.dataset.edge);
      return;
    }
    e.preventDefault();
    appWindow.startResizeDragging(direction).catch((error) => {
      console.error('startResizeDragging failed:', error);
    });
  });
});

const hideModeButton = document.getElementById('hide-mode-btn');
const transparentModeButton = document.getElementById('transparent-mode-btn');
const displayModeButtons = [hideModeButton, transparentModeButton];

function updateDisplayMode(mode) {
  displayModeButtons.forEach((button) => {
    const active = button.dataset.mode === mode;
    button.setAttribute('aria-pressed', String(active));
  });
}

async function changeDisplayMode(mode) {
  try {
    await invoke('set_display_mode', { mode });
    updateDisplayMode(mode);
  } catch (error) {
    console.error(`Could not change widget display mode to ${mode}:`, error);
  }
}

hideModeButton.dataset.mode = 'hide';
transparentModeButton.dataset.mode = 'transparent';
hideModeButton.addEventListener('click', () => {
  const mode = hideModeButton.getAttribute('aria-pressed') === 'true' ? 'normal' : 'hide';
  changeDisplayMode(mode);
});
transparentModeButton.addEventListener('click', () => {
  const mode = transparentModeButton.getAttribute('aria-pressed') === 'true' ? 'normal' : 'transparent';
  changeDisplayMode(mode);
});

// A desktop double-click restores the native window outside this webview.
// Focus returning to the widget therefore means its display mode is Normal.
window.__TAURI__.event.listen('display-mode-changed', ({ payload }) => {
  updateDisplayMode(payload);
}).catch((error) => console.error('Could not subscribe to display mode changes:', error));

appWindow.onFocusChanged(({ payload: focused }) => {
  if (focused) updateDisplayMode('normal');
}).catch((error) => console.error('Could not subscribe to window focus changes:', error));

window.__TAURI__.event.listen('display-controls-availability-changed', ({ payload: available }) => {
  displayModeButtons.forEach((button) => {
    button.hidden = !available;
  });
}).catch((error) => console.error('Could not subscribe to display control availability changes:', error));

invoke('get_options')
  .then((options) => {
    displayModeButtons.forEach((button) => {
      button.hidden = !options.showDisplayModeControls;
    });
  })
  .catch((error) => console.error('Could not load display mode control setting:', error));

document.getElementById('refresh-btn').addEventListener('click', () => call('refresh_calendar'));
document.getElementById('options-btn').addEventListener('click', () => call('open_options_window'));
document.getElementById('close-btn').addEventListener('click', () => call('close_window'));