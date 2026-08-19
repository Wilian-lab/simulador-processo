const state = {
  running: true,
  elapsed: 0,
  pressure: 410,
  westUnder: 41,
  glutenUnder: 42,
  feedFlow: 80,
  faultTriggered: false,
  automationActive: false,
};

const pressureValue = document.getElementById('pressureValue');
const gaugeNeedle = document.getElementById('gaugeNeedle');
const westValveFill = document.getElementById('westValveFill');
const westValveValue = document.getElementById('westValveValue');
const glutenUnderLabel = document.getElementById('glutenUnderLabel');
const mercoUnderLabel = document.getElementById('mercoUnderLabel');
const feedFlowLabel = document.getElementById('feedFlowLabel');
const tankLiquid = document.getElementById('tankLiquid');
const alarmBox = document.getElementById('alarmBox');
const scenarioPressure = document.getElementById('scenarioPressure');
const scenarioUnder = document.getElementById('scenarioUnder');
const scenarioGlutenUnder = document.getElementById('scenarioGlutenUnder');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const mercoValveFill = document.getElementById('mercoValveFill');
const statusPill = document.getElementById('statusPill');
const trendLine = document.getElementById('trendLine');
const glutenMotorRotor = document.getElementById('glutenMotorRotor');

const trendHistory = Array.from({ length: 42 }, () => 410);
const CYCLE_DURATION = 30;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function resetCycle() {
  state.elapsed = 0;
  state.pressure = 410;
  state.westUnder = 41;
  state.glutenUnder = 42;
  state.feedFlow = 80;
  state.faultTriggered = false;
  state.automationActive = false;
  trendHistory.length = 0;
  for (let i = 0; i < 42; i += 1) trendHistory.push(410);
  render();
}

function buildTrendPath(data) {
  const width = 420;
  const height = 120;
  const min = 180;
  const max = 460;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / (max - min)) * (height - 12) - 6;
    return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
  });

  return points.join(' ');
}

function updateProcess() {
  if (!state.running) return;

  state.elapsed += 0.016;

  if (state.elapsed < 12) {
    const oscillation = Math.sin(state.elapsed * 0.8) * 10;
    state.pressure = 410 + oscillation;
    state.westUnder = 41 + Math.sin(state.elapsed * 0.6) * 3;
    state.glutenUnder = 42 + Math.sin(state.elapsed * 0.5) * 2.5;
    state.feedFlow = 80;
    state.automationActive = false;
    state.faultTriggered = false;
  } else if (!state.faultTriggered) {
    state.faultTriggered = true;
    state.automationActive = true;
    state.pressure = 200;
    state.westUnder = 50;
    state.glutenUnder = 100;
    state.feedFlow = 35;
  } else {
    state.pressure = 200 + Math.sin((state.elapsed - 12) * 1.8) * 18;
    state.westUnder = 50;
    state.glutenUnder = 100;
    state.feedFlow = 35;
    state.automationActive = true;
  }

  if (state.elapsed >= CYCLE_DURATION) {
    resetCycle();
    return;
  }

  trendHistory.push(state.pressure);
  if (trendHistory.length > 42) {
    trendHistory.shift();
  }

  render();
}

function render() {
  const pressure = clamp(state.pressure, 130, 1000);
  const west = clamp(state.westUnder, 0, 100);
  const gluten = clamp(state.glutenUnder, 0, 100);
  const flow = clamp(state.feedFlow, 0, 100);

  if (pressureValue) pressureValue.textContent = Math.round(pressure);
  if (scenarioPressure) scenarioPressure.textContent = Math.round(pressure);
  if (scenarioUnder) scenarioUnder.textContent = `${Math.round(west)}%`;
  if (scenarioGlutenUnder) scenarioGlutenUnder.textContent = `${Math.round(gluten)}%`;

  const angle = -120 + ((pressure - 130) / (1000 - 130)) * 240;
  if (gaugeNeedle) {
    gaugeNeedle.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
  }

  if (westValveFill) westValveFill.style.width = `${west}%`;
  if (westValveValue) westValveValue.textContent = `${Math.round(west)}%`;

  if (glutenUnderLabel) glutenUnderLabel.textContent = `${Math.round(gluten)}%`;
  if (mercoValveFill) mercoValveFill.style.width = `${gluten}%`;
  if (mercoUnderLabel) mercoUnderLabel.textContent = `${Math.round(gluten)}%`;
  if (feedFlowLabel) feedFlowLabel.textContent = `${Math.round(flow)}%`;

  if (tankLiquid) {
    tankLiquid.style.height = `${clamp(25 + flow * 0.8, 20, 100)}%`;
  }

  if (trendLine) {
    trendLine.setAttribute('d', buildTrendPath(trendHistory));
  }

  if (glutenMotorRotor) {
    glutenMotorRotor.classList.toggle('manual-fault', false);
    glutenMotorRotor.classList.toggle('stopped', false);
  }

  if (alarmBox) {
    if (state.automationActive) {
      alarmBox.textContent = 'Under da gluten 100%';
      alarmBox.classList.add('alert-on');
      alarmBox.classList.remove('alert-off');
    } else {
      alarmBox.textContent = 'STATUS: NORMAL';
      alarmBox.classList.add('alert-off');
      alarmBox.classList.remove('alert-on');
    }
  }

  if (statusPill) {
    statusPill.textContent = state.automationActive ? 'ALERTA' : 'ESTÁVEL';
    statusPill.classList.toggle('alert', state.automationActive);
    statusPill.classList.toggle('normal', !state.automationActive);
  }
}

function loop() {
  updateProcess();
  requestAnimationFrame(loop);
}

pauseBtn.addEventListener('click', () => {
  state.running = !state.running;
  pauseBtn.textContent = state.running ? '⏸ Pausar Oscilação' : '▶ Iniciar Oscilação';
});

resetBtn.addEventListener('click', () => {
  state.elapsed = 0;
  state.running = true;
  state.pressure = 410;
  state.westUnder = 41;
  state.glutenUnder = 42;
  state.feedFlow = 80;
  state.faultTriggered = false;
  state.automationActive = false;
  trendHistory.length = 0;
  for (let i = 0; i < 42; i += 1) trendHistory.push(410);
  pauseBtn.textContent = '⏸ Pausar Oscilação';
  render();
});

render();
requestAnimationFrame(loop);
