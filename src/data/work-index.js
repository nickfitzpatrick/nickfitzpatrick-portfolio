// Work Index content. EDIT ME: everything in the section is derived from these two lists.
//
// CATEGORIES  the hubs. `pos` is the hub's position as a fraction of the section [x, y].
//             `id` is also the page anchor the hub scrolls to (#ai, #design, ...).
// PROJECTS    one entry per project in src/content/projects (matched by `slug`).
//             `title` and `hook` are written for this section; `short` (about 32 characters, one line)
//             is the glanceable line on closed project cards (the full `hook` shows once a card opens);
//             optional `tag` (e.g. 'Internship') is a small label in the corner of the card's image;
//             optional `note` is a small extra line under `short` on closed cards (only fits cards with a one-line title); the thumbnail and the
//             case-study link come from the project file itself.
//             `cats` lists category ids. Two or more = the dot sits between hubs and glows gold.
export const CATEGORIES = [
  // Array order = order of the category sections down the page; `pos` only places the hub.
  // Hubs sit on a pentagon around the centre (0.5, 0.5; radius 0.36), clockwise from the top in page order.
  // Product is removed for now (Dec 2026); to bring it back, add it here and to the projects' `cats`.
  { name: 'AI', id: 'ai', pos: [0.50, 0.14] },
  { name: 'Machine Learning', id: 'ml', pos: [0.84, 0.39] },
  { name: 'Optimization', id: 'optimization', pos: [0.71, 0.79] },
  { name: 'Data', id: 'data', pos: [0.29, 0.79] },
  { name: 'Design', id: 'design', pos: [0.16, 0.39] },
];

// The first category in `cats` is the project's home: clicking its dot opens it in that section.
export const PROJECTS = [
  { slug: 'argus', title: 'Project Argus', short: 'Optimal satellite ground stations', hook: 'An optimization model that finds the lowest-cost satellite ground-station network for a given coverage goal.', cats: ['optimization'] },
  { slug: 'raid', title: 'RAID', short: 'Teaching robots to dream', hook: 'A robot-learning model that predicts arm movements from just 25 demonstrations by retrieving similar past examples.', cats: ['ml'] },
  { slug: 'geopogo', tag: 'Internship', title: 'Geopogo', short: 'AI services for architects', hook: "An AI platform that turns architects' site photos and early concepts into photorealistic designs, plus a building-code review pilot.", cats: ['ai', 'data'] },
  { slug: 'sketchboard', note: 'Google DeepMind x Gradient x tokens&', tag: 'Hackathon · 3rd place', title: 'Sketchboard', short: 'Turns sketches into mockups', hook: 'An iPad app that turns a hand-drawn sketch and a spoken note into an app mockup.', cats: ['ai', 'design'] },
  { slug: 'emilys-sales-log', tag: 'Freelance', title: "Emily's Sales Log Automation", short: 'Automates sales and payout data', hook: 'An automated workflow that turns a month of handwritten sales logs into vendor payout sheets and sales analytics, with the owner reviewing first.', cats: ['ai'] },
  { slug: 'hermes-lab', title: 'Hermes Multi-Agent Lab', short: 'Agent orchestration for research', hook: 'A multi-agent AI environment, run from Slack, where one Hermes agent coordinates Claude, ChatGPT, Gemini and a local Qwen model.', cats: ['ai', 'ml'] },
  { slug: 'emergency-response', title: 'Emergency Response Allocation', short: 'Faster emergency response in CA', hook: 'A decision-support dashboard showing where California should place emergency response centers and when crash risk peaks.', cats: ['optimization', 'ml'] },
  { slug: 'water-quality', title: 'Water Quality Violations', short: 'Predicts CA water violations', hook: 'A prediction model that flags which California water systems are likely to break contamination limits.', cats: ['ml'] },
  { slug: 'bizgrow-churn', title: 'BizGrow Customer Churn', short: 'Why a SaaS firm lost customers', hook: "A churn analysis that traced a SaaS company's spike in lost customers to one oversold feature, with $29M in contracts at risk.", cats: ['data'] },
  { slug: 'ieor-visit-day', title: 'IEOR Visit Day Scheduler', short: 'Auto-schedules grad visit days', hook: 'A scheduling tool that builds each visiting grad student a two-day schedule of faculty meetings from their preferences.', cats: ['optimization'] },
  { slug: 'mars-power', title: 'Powering Mars Colonies', short: 'Best power mix for a Mars colony', hook: 'A study comparing solar, fission and fusion power for Mars colonies of 6 to 2,000 people.', cats: ['optimization', 'data'] },
  { slug: 'voyla-database', title: 'Voyla! Database Design', short: 'Full data stack for a travel app', hook: 'A database system for a travel app, covering transactions, a data warehouse and an analytics dashboard.', cats: ['data'] },
];
