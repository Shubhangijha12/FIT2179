const specs = [
  ['#vis-loss-trend', 'js/specs/viz01_combined_loss_trend.json'],
  ['#vis-top5-lollipop', 'js/specs/viz02_top5_scams_lollipop.json'],
  ['#vis-top5-slope', 'js/specs/viz03_top5_slope.json'],
  ['#vis-state-map', 'js/specs/viz04_state_report_map.json'],
  ['#vis-monthly', 'js/specs/viz05_monthly_incidents.json'],
  ['#vis-sectors', 'js/specs/viz06_sector_reporting.json'],
  ['#vis-threats', 'js/specs/viz07_threats_heatmap.json'],
  ['#vis-mitre', 'js/specs/viz08_mitre_bubble_matrix.json'],
  ['#vis-dumbbell', 'js/specs/viz09_gov_industry_dumbbell.json'],
  ['#vis-costs', 'js/specs/viz10_business_costs.json'],
  ['#vis-ddos', 'js/specs/viz11_ddos_donut.json'],
  ['#vis-c3', 'js/specs/viz12_c3_mitigations.json'],
  ['#vis-proactive', 'js/specs/viz13_proactive_engagements.json']
];

const embedOptions = {
  actions: true,
  renderer: 'svg',
  tooltip: { theme: 'light' }
};

Promise.all(
  specs.map(([selector, path]) =>
    vegaEmbed(selector, path, embedOptions).catch(error => {
      const node = document.querySelector(selector);
      if (node) {
        node.innerHTML = `<p class="note">This chart could not load. Check the JSON spec path: ${path}</p>`;
      }
      console.error(`Failed to render ${path}`, error);
    })
  )
);
