// One entry per post, newest first. A new post needs its HTML page and one line here, then: node scripts/feed.mjs
const CATEGORIES={agents:'AI & Agents',salesforce:'Salesforce',building:'Building'};
const POSTS=[
{url:'salesforce-authenticator-retirement.html',date:'2026-12-28',cat:'salesforce',title:'Salesforce Authenticator retires in 2027',text:'New enrollments stop on 1 March 2027 and the app retires on 31 October 2027. What admins can do now.',min:2},
{url:'salesforce-aiforce-assistants.html',date:'2026-12-26',cat:'salesforce',title:'One Salesforce, many assistants: the “force” announcements in one place',text:'Slackforce, Claudeforce, ChatGPTforce, Geminiforce, Copilotforce and Salesforce in Grok Bot: what each one is, and its status today.',min:4},
{url:'latest-rest-api-version.html',date:'2026-12-26',cat:'salesforce',title:'Calling the newest REST API version with /latest',text:'A short address for scripts, and why production integrations should still pin a version.',min:1},
{url:'december-agents-and-builders.html',date:'2026-12-26',cat:'salesforce',title:'December on Salesforce: register your agents, and two new ways to build',text:'A date to note for MCP clients, Builder Central and Quick Pages, and a small fix worth copying.',min:2},
{url:'testing-agents.html',date:'2026-12-24',cat:'agents',title:'Test what your agent did, not only what it said',text:'A polite, correct-sounding answer can hide a wrong record update.',min:2},
{url:'agent-identity-and-permissions.html',date:'2026-12-24',cat:'salesforce',title:'Whose permissions does your agent use?',text:'Personal agents, enterprise agents and what changed in December.',min:2},
{url:'mcp-tools-on-salesforce.html',date:'2026-12-24',cat:'agents',title:'Giving agents tools: more is not always better',text:'What tool design costs, and where Salesforce fits.',min:2},
{url:'building-my-portfolio-with-ai.html',date:'2026-12-24',cat:'building',title:'Building my portfolio with AI',text:'What AI got wrong, what it did well, and what I still had to decide myself.',min:2}
];
