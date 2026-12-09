// All static content lives here so components stay clean.
export const NAV = ['Home', 'Agents', 'Pricing', 'Features', 'Contact'];
export const WORDS = ['Execute', 'Automate', 'Summarize', 'Collaborate'];

export const FEATURES = [
  { icon: '⚡', title: 'Workflow actions', text: 'Agents draft summaries, create tasks and route work with guardrails.' },
  { icon: '🔍', title: 'Visibility & audit', text: 'Every agent action is logged so teams can review and trace it.' },
  { icon: '🔒', title: 'Zero data retention', text: 'Keep sensitive information out of training and control retention.' },
  { icon: '🔁', title: 'Reflection loops', text: 'Agents reflect on results, catch issues and improve consistency.' },
  { icon: '🔌', title: 'Deploy to channels', text: 'Works across Slack, Notion, Jira and Google Workspace.' },
  { icon: '🧩', title: 'Prebuilt templates', text: 'Onboarding, support, project updates and approvals in one click.' },
];

export const AGENTS = [
  { name: 'PM agent', desc: 'Turns notes into PRDs, release notes and Jira updates.' },
  { name: 'Support agent', desc: 'Answers tickets, tags issues and escalates when needed.' },
  { name: 'Sales agent', desc: 'Writes follow-ups and keeps your CRM clean.' },
];

export const STATS = [
  { n: '20+', l: 'Common workflows automated' },
  { n: '5,000+', l: 'Users rely on agents every day' },
  { n: '10x', l: 'Faster handling of repeat requests' },
];

export const PLANS = [
  { name: 'Starter', m: 19, y: 15, text: 'Best for individuals and small teams', items: ['3 agents', '1,000 runs / mo', 'Email support'] },
  { name: 'Pro', m: 49, y: 39, text: 'For growing teams running real workflows', items: ['20 agents', '25,000 runs / mo', 'Audit logs', 'Priority support'], hot: true },
  { name: 'Team', m: 99, y: 79, text: 'For teams managing higher volume', items: ['Unlimited agents', '250,000 runs / mo', 'SSO & roles', 'Dedicated manager'] },
];

export const FAQ = [
  { q: 'What is an AI agent in this product?', a: 'A task-focused assistant that reads context, follows rules and takes actions like drafting responses or routing requests, with approvals where needed.' },
  { q: 'Can I control what agents do automatically?', a: 'Yes. You decide which actions run automatically and which need human approval.' },
  { q: 'Is my data used for training?', a: 'No. Zero data retention and training is available based on your policy.' },
];

export const CHAT = [
  { from: 'user', text: 'A new teammate joined today. Create an onboarding checklist.' },
  { from: 'agent', text: 'Done! I created a week 1 checklist and drafted access requests for Slack, Notion and Jira.' },
  { from: 'user', text: 'Great, send a summary to the team.' },
  { from: 'agent', text: 'Summary posted to #team. Waiting for your approval on access.' },
];
