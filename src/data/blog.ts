// Topics shown on the blog page, in sidebar order. Every post names one of
// these in its frontmatter: category: "Roadside Help"
export const CATEGORIES = [
  'Roadside Help',
  'Breakdowns and Crashes',
  'Tow Costs and Yards',
  'EVs and Big Trucks'
] as const;

// "Most Read" in the sidebar, by post slug. Ranked by Google clicks, then
// impressions, from Search Console for the three months to December 21, 2026.
// The site has no page-view analytics, so refresh this by hand now and then.
export const MOST_READ = [
  'car-towed-stockton',
  'tow-cost-stockton',
  'tule-fog-breakdown',
  'accident-i5-stockton',
  'car-overheating-highway-99'
];
