export interface Experience { period: string; role: string; company: string; summary: string; impact: string[]; }
export interface Project { title: string; type: string; description: string; stack: string[]; url: string; }

export const portfolio = {
  name: 'Stevens Tabangay', initials: 'ST', email: 'tabangaystevens@gmail.com', availability: 'Open to selected opportunities',
  roles: ['Software Engineer', 'Quality Engineer', 'Automation Engineer'],
  headline: 'I design dependable software and quality systems for teams that want to ship with confidence.',
  intro: 'I partner with product and engineering teams to make quality visible, delivery calmer, and customer experiences more reliable.',
  cvPath: '/Stevens-Tabangay-CV.txt', links: { linkedin: '#', github: '#' },
};
export const metrics = [['5+', 'years building quality-minded software'], ['3', 'testing layers: UI, API & integration'], ['CI/CD', 'automation built into delivery']];
export const experience: Experience[] = [
  { period: '2023 — Present', role: 'Software Engineer · Quality Engineering', company: 'Product Engineering Team', summary: 'Partnering with engineers and product leaders to improve release confidence through test automation, pragmatic quality strategy, and dependable delivery workflows.', impact: ['Built reusable API and UI test foundations', 'Embedded quality checks into CI/CD pipelines', 'Turned production signals into test priorities'] },
  { period: '2021 — 2023', role: 'Quality Engineer · Test Automation', company: 'Digital Services Team', summary: 'Created a maintainable automation practice for customer-facing journeys and the services behind them, reducing manual verification and improving feedback speed.', impact: ['Designed risk-based regression coverage', 'Collaborated on acceptance criteria early', 'Coached teams on quality ownership'] },
];
export const skills = [{ group: 'Automation', items: ['Playwright', 'Cypress', 'Selenium', 'Robot Framework'] }, { group: 'Engineering', items: ['JavaScript', 'TypeScript', 'Python', 'Angular'] }, { group: 'Quality', items: ['API Testing', 'Contract Testing', 'Test Strategy', 'Observability'] }, { group: 'Delivery', items: ['GitHub Actions', 'Jenkins', 'Docker', 'Git'] }];
export const projects: Project[] = [
  { title: 'Quality Automation Starter', type: 'Open source test framework', description: 'A starter automation architecture for UI and API checks, structured to keep test suites readable, reusable, and ready for CI.', stack: ['Playwright', 'TypeScript', 'GitHub Actions'], url: 'https://github.com/your-github-username/quality-automation-starter' },
  { title: 'API Contract Lab', type: 'Service testing toolkit', description: 'A practical collection of API test patterns and examples for validating contracts, responses, and critical customer workflows.', stack: ['Python', 'Pytest', 'REST APIs'], url: 'https://github.com/your-github-username/api-contract-lab' },
];
export const services = [['01', 'Automation that earns trust', 'Build lean, maintainable UI and API automation that gives teams fast, credible feedback—not more fragile checks.'], ['02', 'Quality systems with signal', 'Shape practical test strategy, coverage, and observability around the risks that matter most to customers and the business.'], ['03', 'Confident continuous delivery', 'Integrate useful quality gates into delivery pipelines so releases remain frequent, visible, and calm.']];
