/**
 * RENDERER.JS
 * UI rendering and DOM manipulation
 */

const Renderer = (() => {
  const cache = {
    regionBBox: {},
    colorMode: null,
    lastAgents: null
  };

  function renderLeftPanel() {
    const html = `
      <div class="sh">💰 Bilancio dello Stato <span style="color:var(--t3);font-size:9px">€ Mld/anno</span></div>
      <div class="budget-panel">
        <div class="bp-head">
          <span class="bp-title">ENTRATE − USCITE</span>
          <span class="bp-balance" id="bp-balance">+€0 Mld</span>
        </div>
        <div class="bp-bar-wrap">
          <div class="bp-bar-track"><div class="bp-bar-fill" id="bp-bar" style="width:50%;background:var(--green)"></div></div>
        </div>
        <div class="bp-rows" id="budget-rows"></div>
      </div>
      <div class="budget-alert" id="budget-alert">⚠️ Deficit eccessivo — rischio crisi del debito.</div>
      <div class="sh">👁 Visualizzazione mappa</div>
      <div class="view-toggles" id="view-toggles"></div>
      <div class="trow" style="margin-top:4px"><span class="tl">Densità popolazione</span><label class="tog"><input type="checkbox" checked id="density-toggle"><div class="ttrack"></div><div class="tthumb"></div></label></div>
      <div class="sep"></div>
      ${renderPolicyControls()}
    `;
    document.getElementById('left-panel').innerHTML = html;
    attachPolicyEventListeners();
  }

  function renderPolicyControls() {
    return `
      <div class="sh">🏛 Politica Fiscale</div>
      <div id="policy-controls"></div>
    `;
  }

  function attachPolicyEventListeners() {
    // Attach listeners to policy sliders
    document.querySelectorAll('[data-policy]').forEach(el => {
      el.addEventListener('input', (e) => {
        const key = e.target.dataset.policy;
        const value = parseFloat(e.target.value);
        AppState.updatePolicy(key, value);
      });
    });

    document.getElementById('density-toggle')?.addEventListener('change', (e) => {
      AppState.set('showDensity', e.target.checked);
      renderDensity();
    });
  }

  function updateBudgetDisplay(budget) {
    document.getElementById('bp-in').textContent = '€' + Math.round(budget.entrate) + ' Mld';
    document.getElementById('bp-health').textContent = '€' + Math.round(budget.health) + ' Mld';
    document.getElementById('bp-edu').textContent = '€' + Math.round(budget.edu) + ' Mld';
    document.getElementById('bp-welfare').textContent = '€' + Math.round(budget.welfare) + ' Mld';
    document.getElementById('bp-inv').textContent = '€' + Math.round(budget.inv) + ' Mld';
    document.getElementById('bp-debt').textContent = '€' + Math.round(budget.debt) + ' Mld';
    document.getElementById('bp-out').textContent = '€' + Math.round(budget.uscite) + ' Mld';

    const balEl = document.getElementById('bp-balance');
    const sign = budget.balance >= 0 ? '+' : '';
    balEl.textContent = sign + '€' + Math.round(budget.balance) + ' Mld';
    balEl.className = 'bp-balance ' + (budget.balance > 30 ? 'surplus' : budget.balance > -50 ? 'ok' : 'deficit');

    const pct = Math.max(5, Math.min(95, 50 + budget.balance / 10));
    const bbar = document.getElementById('bp-bar');
    bbar.style.width = pct + '%';
    bbar.style.background = budget.balance > 30 ? 'var(--green)' : budget.balance > -50 ? 'var(--yellow)' : 'var(--red)';

    document.getElementById('budget-alert').className = 'budget-alert' + (budget.balance < -100 ? ' show' : '');
  }

  function computeRegionBBoxes() {
    cache.regionBBox = {};
    Object.keys(REGIONS).forEach(id => {
      const path = document.getElementById('r-' + id);
      if (!path) return;
      try {
        cache.regionBBox[id] = path.getBBox();
      } catch (e) {
        console.warn(`Could not get BBox for region ${id}`);
      }
    });
  }

  function isInRegion(svg, id, x, y) {
    const path = document.getElementById('r-' + id);
    if (!path) return false;
    try {
      const pt = svg.createSVGPoint();
      pt.x = x;
      pt.y = y;
      return path.isPointInFill(pt);
    } catch (e) {
      return false;
    }
  }

  function renderDensity() {
    const layer = document.getElementById('density-layer');
    layer.innerHTML = '';
    AppState.set('densityDots', []);

    if (!AppState.get('showDensity')) return;

    const svg = document.getElementById('map-svg');
    if (Object.keys(cache.regionBBox).length === 0) computeRegionBBoxes();

    const svgRect = svg.getBoundingClientRect();
    const cw = document.getElementById('cw').getBoundingClientRect();
    const scaleX = svgRect.width / 520;
    const scaleY = svgRect.height / 720;
    const offX = svgRect.left - cw.left;
    const offY = svgRect.top - cw.top;

    const densityDots = [];

    Object.keys(REGIONS).forEach(id => {
      const r = REGIONS[id];
      const bb = cache.regionBBox[id];
      if (!bb || bb.width <= 0 || bb.height <= 0) return;

      const count = Math.max(4, Math.min(90, Math.round(r.density * 0.5)));
      const types = ['employed', 'employed', 'professional', 'precarious', 'precarious', 'unemployed'];
      let placed = 0, attempts = 0;
      const maxAttempts = count * 40;

      while (placed < count && attempts < maxAttempts) {
        attempts++;
        const svgX = bb.x + Math.random() * bb.width;
        const svgY = bb.y + Math.random() * bb.height;
        if (!isInRegion(svg, id, svgX, svgY)) continue;

        const px = svgX * scaleX + offX;
        const py = svgY * scaleY + offY;
        const dot = document.createElement('div');
        dot.className = 'ddot';
        const type = types[Math.floor(Math.random() * types.length)];
        const size = Math.random() < 0.15 ? 5 : 3;
        dot.style.cssText = `left:${px}px;top:${py}px;width:${size}px;height:${size}px;background:${COLORS[type]};opacity:${(0.5 + Math.random() * 0.4).toFixed(2)};`;
        dot.dataset.regionId = id;
        layer.appendChild(dot);
        densityDots.push({ el: dot, cx: px, cy: py, svgX, svgY, rid: id, type });
        placed++;
      }
    });

    AppState.set('densityDots', densityDots);
  }

  function updateColors() {
    const colorMode = AppState.get('colorMode');
    if (cache.colorMode === colorMode && cache.lastAgents === AppState.get('agents')) return; // Cache hit

    cache.colorMode = colorMode;
    cache.lastAgents = AppState.get('agents');

    Object.keys(REGIONS).forEach(id => {
      const el = document.getElementById('r-' + id);
      if (!el) return;

      const r = REGIONS[id];
      const agents = AppState.get('agents').filter(a => a.region === id);
      const avgH = agents.length ? agents.reduce((s, a) => s + a.happy, 0) / agents.length : 55;
      const avgI = agents.length ? agents.reduce((s, a) => s + a.income, 0) / agents.length : r.gdppc / 12;

      if (colorMode === 'none') {
        el.style.fill = '';
        return;
      }

      let t;
      if (colorMode === 'happy') t = avgH / 100;
      else if (colorMode === 'gdp') t = (r.gdppc - 17000) / (38500 - 17000);
      else if (colorMode === 'unemp') t = 1 - (r.unemp - 3.5) / (18.5 - 3.5);
      else t = 0.5;

      const v = Math.round(20 + t * 50);
      el.style.fill = `rgb(${v},${v},${Math.round(v * 0.7)})`;
    });
  }

  return {
    renderLeftPanel,
    updateBudgetDisplay,
    renderDensity,
    updateColors,
    computeRegionBBoxes
  };
})();
