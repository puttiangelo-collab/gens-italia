/**
 * ENGINE.JS
 * Policy engine: pure functions for calculations
 */

const PolicyEngine = (() => {
  /**
   * Apply policy rules to agents (pure function)
   */
  function applyPolicy(agents, policies) {
    return agents.map(agent => {
      let boost = 0, happinessEffect = 0;

      // Tax benefits
      if (agent.bi * 12 < policies.soglia * 1000 && agent.bi > 0) {
        boost += agent.bi * policies.irpef / 100;
        happinessEffect += policies.irpef * HAPPINESS_COEFF.irpefSensitivity;
      }

      // Minimum wage
      if (agent.bi > 0 && agent.bi < policies.minwage * 160) {
        boost += policies.minwage * 160 - agent.bi;
        happinessEffect += 4;
      }

      // Universal basic income
      if (policies.ubi > 0) {
        boost += policies.ubi;
        happinessEffect += policies.ubi / 50;
      }

      // Employment income
      if (agent.type === 'unemployed') {
        agent.income = policies.unemp;
        happinessEffect += (policies.unemp - 480) / 60;
      } else {
        agent.income = agent.bi + boost;
      }

      // Welfare
      happinessEffect += (policies.health - 7) * HAPPINESS_COEFF.healthPerPoint;
      happinessEffect += (policies.edu - 4) * HAPPINESS_COEFF.eduPerPoint;
      happinessEffect += (40 - policies.workweek) * HAPPINESS_COEFF.workweekEffect;

      // Retirement
      if (agent.type === 'retired' && agent.age >= policies.retage) {
        happinessEffect += HAPPINESS_COEFF.retiredBonus;
      } else if (agent.type === 'retired' && agent.age < policies.retage) {
        happinessEffect -= HAPPINESS_COEFF.retiredPenalty;
      }

      // Macro shocks
      if (policies.inflation > HAPPINESS_COEFF.inflationThreshold) {
        happinessEffect -= (policies.inflation - HAPPINESS_COEFF.inflationThreshold) * HAPPINESS_COEFF.inflationEffect;
      }
      if (policies.rate > HAPPINESS_COEFF.rateThreshold) {
        happinessEffect -= (policies.rate - HAPPINESS_COEFF.rateThreshold) * HAPPINESS_COEFF.rateEffect;
      }

      if (policies.recession) {
        agent.income *= 0.87;
        happinessEffect -= HAPPINESS_COEFF.recessionEffect;
      }
      if (policies.techboom && agent.type === 'professional') {
        agent.income *= 1.12;
        happinessEffect += HAPPINESS_COEFF.techboomBonus;
      }
      if (policies.pandemic) {
        agent.income *= 0.82;
        happinessEffect -= HAPPINESS_COEFF.pandemicEffect;
      }
      if (policies.energy) {
        agent.income *= 0.93;
        happinessEffect -= HAPPINESS_COEFF.energyEffect;
      }
      if (policies.automation && (agent.type === 'employed' || agent.type === 'precarious')) {
        happinessEffect -= HAPPINESS_COEFF.automationEffect;
      }

      // Natality
      if (policies.natalita !== 0) {
        happinessEffect += policies.natalita * HAPPINESS_COEFF.natalitaSensitivity;
      }

      // Southern investment
      if (policies.south > 2 && SOUTHERN_REGIONS.indexOf(agent.region) >= 0) {
        happinessEffect += (policies.south - 2) * HAPPINESS_COEFF.southInvestmentEffect;
      }

      agent.happy = Math.max(5, Math.min(97, 50 + happinessEffect + (agent.income - 1500) / HAPPINESS_COEFF.incomeEffect));

      return agent;
    });
  }

  /**
   * Compute state budget
   */
  function computeBudget(policies) {
    let entrate = BASE_BUDGET.entrate;
    entrate -= policies.irpef * 2.0;
    entrate += (policies.iva - 22) * 7.5;
    entrate += (24 - policies.corp) * (-1.4);

    if (policies.recession) entrate *= 0.88;
    if (policies.techboom) entrate *= 1.04;
    if (policies.pandemic) entrate *= 0.82;

    const healthSpend = BASE_BUDGET.health * (policies.health / 7);
    const eduSpend = BASE_BUDGET.edu * (policies.edu / 4);
    const welfareSpend = BASE_BUDGET.welfare + (policies.unemp - 480) * 0.008 + policies.ubi * 0.04;
    const invSpend = BASE_BUDGET.inv * (policies.south / 2);
    const debtCost = BASE_BUDGET.debt * (1 + (policies.rate - 3.5) * 0.08);
    const uscite = healthSpend + BASE_BUDGET.pension + eduSpend + welfareSpend + invSpend + debtCost + BASE_BUDGET.other;

    const balance = entrate - uscite;

    return {
      balance,
      entrate,
      uscite,
      health: healthSpend,
      edu: eduSpend,
      welfare: welfareSpend,
      inv: invSpend,
      debt: debtCost
    };
  }

  /**
   * Calculate regional metrics
   */
  function getRegionalMetrics(regionId, agents, policies) {
    const regionAgents = agents.filter(a => a.region === regionId);
    const region = REGIONS[regionId];

    if (!regionAgents.length) {
      return {
        avgHappiness: 50,
        avgIncome: region.gdppc / 12,
        unemploymentRate: region.unemp,
        gdppc: region.gdppc
      };
    }

    const avgHappiness = regionAgents.reduce((s, a) => s + a.happy, 0) / regionAgents.length;
    const avgIncome = regionAgents.reduce((s, a) => s + a.income, 0) / regionAgents.length;

    return {
      avgHappiness,
      avgIncome,
      unemploymentRate: region.unemp,
      gdppc: region.gdppc,
      population: region.pop,
      incomeImpact: avgIncome - (region.gdppc / 12)
    };
  }

  return {
    applyPolicy,
    computeBudget,
    getRegionalMetrics
  };
})();
