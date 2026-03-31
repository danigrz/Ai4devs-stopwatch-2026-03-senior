const state = {
  mode: 'stopwatch',
  intervalId: null,
  isRunning: false,
  stopwatchElapsedMs: 0,
  stopwatchStartTimestamp: null,
  countdownTotalMs: 0,
  countdownRemainingMs: 0,
  countdownTargetTimestamp: null
};

const elements = {
  modeStopwatch: document.getElementById('modeStopwatch'),
  modeCountdown: document.getElementById('modeCountdown'),
  countdownInputs: document.getElementById('countdownInputs'),
  mainTime: document.getElementById('mainTime'),
  msTime: document.getElementById('msTime'),
  displayCard: document.getElementById('displayCard'),
  eventBanner: document.getElementById('eventBanner'),
  startBtn: document.getElementById('startBtn'),
  stopBtn: document.getElementById('stopBtn'),
  resetBtn: document.getElementById('resetBtn'),
  hoursInput: document.getElementById('hoursInput'),
  minutesInput: document.getElementById('minutesInput'),
  secondsInput: document.getElementById('secondsInput')
};

document.addEventListener('DOMContentLoaded', init);

function init() {
  bindEvents();
  switchMode('stopwatch');
  render();
}

function bindEvents() {
  elements.modeStopwatch.addEventListener('click', () => switchMode('stopwatch'));
  elements.modeCountdown.addEventListener('click', () => switchMode('countdown'));

  elements.startBtn.addEventListener('click', handleStart);
  elements.stopBtn.addEventListener('click', handleStop);
  elements.resetBtn.addEventListener('click', handleReset);

  [elements.hoursInput, elements.minutesInput, elements.secondsInput].forEach((input) => {
    input.addEventListener('input', handleCountdownInputChange);
  });
}

function switchMode(mode) {
  stopActiveInterval();
  hideBanner();

  state.mode = mode;
  state.isRunning = false;

  elements.modeStopwatch.classList.toggle('active', mode === 'stopwatch');
  elements.modeCountdown.classList.toggle('active', mode === 'countdown');
  elements.countdownInputs.classList.toggle('section-hidden', mode !== 'countdown');

  clearDisplayEffects();

  if (mode === 'stopwatch') {
    state.stopwatchElapsedMs = 0;
    state.stopwatchStartTimestamp = null;
  } else {
    const countdownMs = getCountdownInputMilliseconds();
    state.countdownTotalMs = countdownMs;
    state.countdownRemainingMs = countdownMs;
    state.countdownTargetTimestamp = null;
  }

  render();
}

function handleStart() {
  hideBanner();

  if (state.mode === 'stopwatch') {
    startStopwatch();
    return;
  }

  startCountdown();
}

function handleStop() {
  if (!state.isRunning) return;

  if (state.mode === 'stopwatch') {
    state.stopwatchElapsedMs = getCurrentStopwatchElapsed();
    state.stopwatchStartTimestamp = null;
    state.isRunning = false;
    stopActiveInterval();
    render();
    triggerStopwatchStoppedEvent();
    return;
  }

  state.countdownRemainingMs = getCurrentCountdownRemaining();
  state.countdownTargetTimestamp = null;
  state.isRunning = false;
  stopActiveInterval();
  render();
}

function handleReset() {
  stopActiveInterval();
  state.isRunning = false;
  hideBanner();
  clearDisplayEffects();

  if (state.mode === 'stopwatch') {
    state.stopwatchElapsedMs = 0;
    state.stopwatchStartTimestamp = null;
  } else {
    const countdownMs = getCountdownInputMilliseconds();
    state.countdownTotalMs = countdownMs;
    state.countdownRemainingMs = countdownMs;
    state.countdownTargetTimestamp = null;
  }

  render();
}

function handleCountdownInputChange() {
  if (state.mode !== 'countdown' || state.isRunning) return;

  const countdownMs = getCountdownInputMilliseconds();
  state.countdownTotalMs = countdownMs;
  state.countdownRemainingMs = countdownMs;
  render();
}

function startStopwatch() {
  if (state.isRunning) return;

  state.isRunning = true;
  state.stopwatchStartTimestamp = Date.now() - state.stopwatchElapsedMs;

  stopActiveInterval();
  state.intervalId = setInterval(render, 31);
  render();
}

function startCountdown() {
  const countdownMs = state.isRunning
    ? getCurrentCountdownRemaining()
    : getCountdownInputMilliseconds();

  if (countdownMs <= 0) {
    showBanner('Introduce un tiempo válido mayor que cero.', 'finish');
    return;
  }

  state.countdownTotalMs = countdownMs;
  state.countdownRemainingMs = countdownMs;
  state.countdownTargetTimestamp = Date.now() + countdownMs;
  state.isRunning = true;

  stopActiveInterval();
  state.intervalId = setInterval(() => {
    const remaining = getCurrentCountdownRemaining();

    if (remaining <= 0) {
      state.countdownRemainingMs = 0;
      state.countdownTargetTimestamp = null;
      state.isRunning = false;
      stopActiveInterval();
      render();
      triggerCountdownFinishedEvent();
      return;
    }

    state.countdownRemainingMs = remaining;
    render();
  }, 31);

  render();
}

function stopActiveInterval() {
  if (state.intervalId) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }
}

function getCurrentStopwatchElapsed() {
  if (!state.isRunning || !state.stopwatchStartTimestamp) {
    return state.stopwatchElapsedMs;
  }
  return Date.now() - state.stopwatchStartTimestamp;
}

function getCurrentCountdownRemaining() {
  if (!state.isRunning || !state.countdownTargetTimestamp) {
    return state.countdownRemainingMs;
  }
  return Math.max(0, state.countdownTargetTimestamp - Date.now());
}

function getCountdownInputMilliseconds() {
  const hours = clamp(parseInt(elements.hoursInput.value) || 0, 0, 99);
  const minutes = clamp(parseInt(elements.minutesInput.value) || 0, 0, 59);
  const seconds = clamp(parseInt(elements.secondsInput.value) || 0, 0, 59);

  return ((hours * 3600) + (minutes * 60) + seconds) * 1000;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function render() {
  let timeMs = 0;

  if (state.mode === 'stopwatch') {
    timeMs = getCurrentStopwatchElapsed();
    state.stopwatchElapsedMs = timeMs;
  } else {
    timeMs = state.isRunning
      ? getCurrentCountdownRemaining()
      : state.countdownRemainingMs;
    state.countdownRemainingMs = timeMs;
  }

  const formatted = formatTime(timeMs);
  elements.mainTime.textContent = formatted.main;
  elements.msTime.textContent = formatted.ms;
}

function formatTime(ms) {
  const total = Math.max(0, ms);
  const h = Math.floor(total / 3600000);
  const m = Math.floor((total % 3600000) / 60000);
  const s = Math.floor((total % 60000) / 1000);
  const msPart = total % 1000;

  return {
    main: [h, m, s].map(v => String(v).padStart(2, '0')).join(':'),
    ms: String(msPart).padStart(3, '0')
  };
}

function triggerCountdownFinishedEvent() {
  clearDisplayEffects();
  elements.displayCard.classList.add('flash-finish');
  showBanner('⏰ Tiempo finalizado', 'finish');
  navigator.vibrate?.([200, 100, 200]);
}

function triggerStopwatchStoppedEvent() {
  clearDisplayEffects();
  elements.displayCard.classList.add('flash-stopwatch');
  showBanner('⏱️ Tiempo registrado', 'stopwatch');
  navigator.vibrate?.([100]);
}

function showBanner(msg, type) {
  elements.eventBanner.textContent = msg;
  elements.eventBanner.className = `event-banner ${type} show`;
}

function hideBanner() {
  elements.eventBanner.className = 'event-banner';
}

function clearDisplayEffects() {
  elements.displayCard.classList.remove('flash-finish', 'flash-stopwatch');
}