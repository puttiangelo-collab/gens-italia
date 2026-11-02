window.GENS_ITALIA = window.GENS_ITALIA || {};
window.GENS_ITALIA.state = Object.assign(window.GENS_ITALIA.state || {}, {
  P: Object.assign({}, window.GENS_ITALIA.defaultPolicy || {}),
  BASELINE: null,
  SPD: 4,
  SY: 2025,
  SM: 0,
  STCK: 0,
  lastT: 0,
  PAUSED: false,
  COLOR_MODE: 'none',
  SHOW_DENSITY: true,
  selReg: null,
  evLog: [],
  densityDots: [],
  scenarios: [{ name: 'Baseline Italia', params: null }],
  activeScenario: 0,
  CURRENT_TAB: 'map'
});

if (!window.GENS_ITALIA.state.BASELINE) {
  window.GENS_ITALIA.state.BASELINE = JSON.parse(JSON.stringify(window.GENS_ITALIA.state.P));
}

if (!window.GENS_ITALIA.state.scenarios[0].params) {
  window.GENS_ITALIA.state.scenarios[0].params = JSON.parse(JSON.stringify(window.GENS_ITALIA.state.P));
}
