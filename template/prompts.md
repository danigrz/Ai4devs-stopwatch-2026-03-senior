Primer prompt:

Genera un prompt para realizar un stop-watch con dos tipos de funciones: 

La primera es contador, establecer un contador por horas, minutos y segundos 
La segunda es stopwatch con un inicio y fin Para ello quiero que uses buenas prácticas de programacion, usa bootstrap a través de cdn y estilo apple

TODO: Crear archivo index.html Crear archivo script.js Como referencia de stopwatch fíjate en la foto, para el contador puedes hacer algo inspirado en la foto 

Requisitos funcionales. 
Cuando el contador llegue a cero, mostrar un evento animado acorde a la situacion
Cuando el stopwatch se pare de forma manual, mostrar un evento animado acorde a la situacion

Resultado:
Aquí tienes un prompt completo y bien estructurado que puedes usar (por ejemplo con una IA generadora de código o como especificación de desarrollo) para crear tu aplicación de contador + stopwatch siguiendo buenas prácticas, Bootstrap CDN y estilo Apple 👇

🧠 Prompt

Desarrolla una aplicación web moderna de temporizador con dos modos: contador regresivo y stopwatch (cronómetro).

La aplicación debe estar estructurada en dos archivos separados:

index.html
script.js
🎯 Requisitos generales
Usar HTML5, CSS3 y JavaScript vanilla
Usar Bootstrap 5 vía CDN
Seguir buenas prácticas de programación
Código modular
Separación de responsabilidades
Uso de funciones reutilizables
Manejo limpio del estado
Diseño inspirado en Apple (minimalista, limpio, moderno)
Bordes redondeados
Sombras suaves
Tipografía clara
Botones grandes y accesibles
UI responsive
🎨 Diseño (inspiración)

Tomar como referencia un cronómetro con:

Display grande centrado (HH:MM:SS)
Botones grandes:
Verde → acción positiva (Start)
Rojo → acción destructiva (Clear / Stop)
📄 index.html

Debe incluir:

Bootstrap CDN
Contenedor principal centrado vertical y horizontalmente
Dos pestañas o botones para cambiar entre:
🕒 Stopwatch
⏳ Contador
Componentes:
1. Display principal
Formato: HH:MM:SS
Opcional: milisegundos pequeños
Fondo claro estilo Apple (gris suave)
Bordes redondeados grandes
2. Botones

Para Stopwatch:

Start
Stop
Reset

Para Contador:

Inputs:
Horas
Minutos
Segundos
Botones:
Start
Pause
Reset
⚙️ script.js

Organizar el código en módulos o funciones separadas:

1. Estado global
const state = {
  mode: 'stopwatch', // or 'countdown'
  interval: null,
  time: 0,
  isRunning: false
};
2. Funcionalidad Stopwatch
Iniciar conteo desde 0
Incrementar cada segundo (o milisegundo si se desea)
Botón Stop:
Detiene el tiempo
Lanza animación visual
Reset:
Vuelve a 00:00:00
3. Funcionalidad Contador
Permitir ingresar HH:MM:SS
Convertir a segundos
Cuenta regresiva
Cuando llegue a 0:
Detener automáticamente
Lanzar animación
4. Renderizado
Función para formatear tiempo:
function formatTime(seconds) {
  // retorna HH:MM:SS
}
Actualizar DOM eficientemente
✨ Animaciones (IMPORTANTE)
1. Cuando el contador llega a cero

Mostrar una animación llamativa:

Fondo con glow o pulso
Vibración ligera
Mensaje tipo:
"⏰ Tiempo finalizado"
Sonido opcional
2. Cuando el stopwatch se detiene manualmente

Mostrar animación más sutil:

Efecto de escala (zoom)
Cambio de color temporal
Mensaje:
"⏱️ Tiempo registrado"
🎨 Estilo Apple (CSS sugerido)
border-radius: 20px+
box-shadow: 0 4px 20px rgba(0,0,0,0.1)
Colores:
Verde: #30D158
Rojo: #FF3B30
Gris claro: #F2F2F7
Transiciones suaves:
transition: all 0.2s ease-in-out;
🧩 Extras (opcional pero recomendado)
Guardar último tiempo en localStorage
Vibración en móvil (navigator.vibrate)
Modo oscuro automático
📦 Resultado esperado

Una app web que:

Permite alternar entre contador y cronómetro
Tiene UI limpia estilo Apple
Funciona sin frameworks
Tiene animaciones cuando:
El contador llega a 0
Se detiene el stopwatch

Si quieres, en el siguiente paso te puedo generar directamente el index.html + script.js completos listos para usar, siguiendo exactamente este prompt 👍

------

Segundo prompt:

dame el archivo html y js para descargar

Resultado:
Listo.

Descarga aquí:
index.html
script.js

Nota: ambos archivos deben estar en la misma carpeta para que index.html cargue correctamente script.js.

------

Tercer prompt:

Falla la url de descarga del archivo script.js, pegamelo directamente aqui

Resultado:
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