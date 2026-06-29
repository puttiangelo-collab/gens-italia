/**
 * STATE.JS
 * Centralized state management using module pattern
 */

const AppState = (() => {
  // Private state
  const state = {
    policies: {
      irpef: 5, soglia: 30, corp: 24, iva: 22, minwage: 9, unemp: 480, workweek: 40,
      retage: 67, health: 7, edu: 4, ubi: 0, south: 2, inflation: 2, rate: 3.5,
      natalita: 0, recession: false, techboom: false, pandemic: false, energy: false, automation: false
    },
    baseline: null,
    year: 2025,
    month: 0,
    speed: 4,
    paused: false,
    agents: [],
    scenarios: [],
    activeScenario: 0,
    selectedRegion: null,
    colorMode: 'none',
    showDensity: true,
    currentTab: 'map',
    eventLog: [],
    densityDots: [],
    regionBBox: {}
  };

  // Initialize baseline
  state.baseline = JSON.parse(JSON.stringify(state.policies));
  state.agents = PROFILES.map(p => ({
    ...p,
    income: p.bi,
    happy: 50 + Math.random() * 20
  }));
  state.scenarios = [{ name: 'Baseline Italia', params: JSON.parse(JSON.stringify(state.policies)) }];

  // Observers for state changes
  const observers = {};

  return {
    get: (path) => {
      const keys = path.split('.');
      let value = state;
      for (const key of keys) {
        value = value[key];
        if (value === undefined) return undefined;
      }
      return value;
    },

    set: (path, value) => {
      const keys = path.split('.');
      let obj = state;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
      }
      const lastKey = keys[keys.length - 1];
      obj[lastKey] = value;
      this.notify(path, value);
    },

    getPolicies: () => state.policies,
    getAgents: () => state.agents,
    getScenarios: () => state.scenarios,
    getBaseline: () => state.baseline,
    getSelectedRegion: () => state.selectedRegion,
    getEventLog: () => state.eventLog,

    updatePolicy: (key, value) => {
      if (state.policies[key] === undefined) {
        console.warn(`Unknown policy: ${key}`);
        return;
      }
      state.policies[key] = value;
      this.notify('policies', state.policies);
    },

    updatePolicies: (updates) => {
      Object.assign(state.policies, updates);
      this.notify('policies', state.policies);
    },

    setAgents: (agents) => {
      state.agents = agents;
      this.notify('agents', agents);
    },

    resetToBaseline: () => {
      state.policies = JSON.parse(JSON.stringify(state.baseline));
      state.activeScenario = 0;
      this.notify('policies', state.policies);
    },

    saveScenario: (name, params) => {
      state.scenarios.push({ name, params: JSON.parse(JSON.stringify(params || state.policies)) });
      this.notify('scenarios', state.scenarios);
    },

    loadScenario: (index) => {
      if (index >= 0 && index < state.scenarios.length) {
        state.policies = JSON.parse(JSON.stringify(state.scenarios[index].params));
        state.activeScenario = index;
        this.notify('policies', state.policies);
      }
    },

    addEvent: (text, type = 'info') => {
      const event = { text, type, time: new Date() };
      state.eventLog.unshift(event);
      if (state.eventLog.length > 50) state.eventLog.pop();
      this.notify('eventLog', state.eventLog);
    },

    setSelectedRegion: (regionId) => {
      state.selectedRegion = regionId;
      this.notify('selectedRegion', regionId);
    },

    setColorMode: (mode) => {
      state.colorMode = mode;
      this.notify('colorMode', mode);
    },

    toggleDensity: () => {
      state.showDensity = !state.showDensity;
      this.notify('showDensity', state.showDensity);
    },

    setCurrentTab: (tab) => {
      state.currentTab = tab;
      this.notify('currentTab', tab);
    },

    subscribe: (path, callback) => {
      if (!observers[path]) observers[path] = [];
      observers[path].push(callback);
      return () => {
        observers[path] = observers[path].filter(cb => cb !== callback);
      };
    },

    notify: (path, value) => {
      if (observers[path]) {
        observers[path].forEach(cb => cb(value));
      }
      // Also notify parent paths (e.g., 'policies' if 'policies.irpef' changed)
      const parts = path.split('.');
      for (let i = parts.length - 1; i > 0; i--) {
        const parentPath = parts.slice(0, i).join('.');
        if (observers[parentPath]) {
          observers[parentPath].forEach(cb => cb(state[parentPath] || null));
        }
      }
    },

    getState: () => JSON.parse(JSON.stringify(state))
  };
})();
