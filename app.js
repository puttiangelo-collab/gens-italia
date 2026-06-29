/**
 * APP.JS
 * Main application initialization and event handling
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize
  Renderer.computeRegionBBoxes();
  Renderer.renderLeftPanel();
  Renderer.renderDensity();
  Renderer.updateColors();

  // Subscribe to state changes
  AppState.subscribe('policies', (policies) => {
    const agents = PolicyEngine.applyPolicy(AppState.get('agents'), policies);
    AppState.setAgents(agents);

    const budget = PolicyEngine.computeBudget(policies);
    Renderer.updateBudgetDisplay(budget);

    // Debounce density and color updates
    debounce(() => {
      Renderer.renderDensity();
      Renderer.updateColors();
    }, 300)();
  });

  // Tab switching
  document.querySelectorAll('[data-tab]').forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabName = e.target.dataset.tab;
      switchTab(tabName);
    });
  });

  // Speed control
  document.getElementById('speed-select').addEventListener('change', (e) => {
    AppState.set('speed', parseInt(e.target.value));
  });

  // Pause button
  document.getElementById('pause-btn').addEventListener('click', () => {
    AppState.set('paused', !AppState.get('paused'));
    updatePauseButton();
  });

  // Definition modal
  document.getElementById('def-close').addEventListener('click', closeDef);
  document.getElementById('def-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDef();
  });

  // Scenario application
  document.getElementById('scenario-btn').addEventListener('click', runScenario);
});

function switchTab(tabName) {
  AppState.setCurrentTab(tabName);

  // Update UI
  document.querySelectorAll('.ntab').forEach(el => el.classList.remove('on'));
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('on');

  document.getElementById('layout-map').style.display = tabName === 'map' ? 'grid' : 'none';
  document.getElementById('layout-sim').style.display = tabName === 'sim' ? 'block' : 'none';
  document.getElementById('layout-rep').style.display = tabName === 'rep' ? 'block' : 'none';
}

function updatePauseButton() {
  const btn = document.getElementById('pause-btn');
  const dot = document.getElementById('sdot');
  const paused = AppState.get('paused');

  if (paused) {
    btn.classList.add('paused');
    btn.textContent = '▶ Riprendi';
    dot.classList.add('paused');
  } else {
    btn.classList.remove('paused');
    btn.textContent = '⏸ Pausa';
    dot.classList.remove('paused');
  }
}

function runScenario() {
  const input = document.getElementById('scenario-input').value;
  if (!input.trim()) return;

  const feedback = document.getElementById('scenario-feedback');
  feedback.textContent = 'Parsing scenario...';

  try {
    // Simple parsing: extract numbers and policy keywords
    const updates = parseScenarioInput(input);
    AppState.updatePolicies(updates);
    feedback.textContent = '✓ Scenario applicato!';
    setTimeout(() => { feedback.textContent = ''; }, 3000);
  } catch (e) {
    feedback.textContent = '✗ Errore nel parsing';
    AppState.addEvent(`Scenario parsing failed: ${e.message}`, 'error');
  }
}

function parseScenarioInput(input) {
  const updates = {};
  const lowerInput = input.toLowerCase();

  // Simple keyword-based parsing
  if (lowerInput.includes('natalità')) {
    const match = input.match(/(\d+)%/);
    if (match) updates.natalita = parseInt(match[1]);
  }
  if (lowerInput.includes('irpef') || lowerInput.includes('tasse')) {
    const match = input.match(/(\d+)%/);
    if (match) updates.irpef = parseInt(match[1]);
  }
  if (lowerInput.includes('sud') || lowerInput.includes('mezzogiorno')) {
    updates.south = 5; // Increase southern investment
  }
  if (lowerInput.includes('crisi') || lowerInput.includes('recessione')) {
    updates.recession = true;
  }

  return updates;
}

function closeDef() {
  document.getElementById('def-overlay').classList.remove('show');
}

// Utility: Debounce function
function debounce(fn, ms) {
  let timeout;
  return function debounced(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), ms);
  };
}
