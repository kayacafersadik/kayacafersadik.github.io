// One entry per post, newest first. A new post needs its HTML page and one line here, then: node scripts/feed.mjs
const CATEGORIES={basics:'AI basics',agents:'AI & Agents',salesforce:'Salesforce',building:'Building'};
const POSTS=[
{url:'spring-27-release.html',img:'.jpg',date:'2026-12-30',cat:'salesforce',title:"Spring '27: the dates, and three things developers should check",text:"Refresh a sandbox by 7 January, check the sign-in flows that retire, and try relevant tests and elastic limits.",min:3},
{url:'keyboard-test-lwc.html',date:'2026-12-30',cat:'salesforce',title:"Put the mouse away: a keyboard test for your Lightning components",text:"Four things to look for, a demo you can try, and a checklist for your next UAT.",min:3},
{url:'soap-login-changes.html',date:'2026-12-28',cat:'salesforce',title:"SOAP API login(): the dates that can break your integrations",text:"A permission is already required, two more rules arrive on 31 January 2027, and login() is removed in Summer ’27.",min:2},
{url:'agent-memory-types.html',date:'2026-12-28',cat:'agents',title:"Agent memory is not one thing: seven kinds",text:"Seven questions an agent has to answer, shown on one request: “tell me tomorrow if the sync fails again”.",min:3},
{url:'what-is-an-llm.html',date:'2026-12-28',cat:'basics',title:"What is an LLM? The brain without your notes",text:"A language model predicts text. That explains both what it does well and where it goes wrong.",min:4},
{url:'what-is-rag.html',date:'2026-12-28',cat:'basics',title:"What is RAG? An open-book exam for a model",text:"Retrieval-augmented generation: find the right pages first, then answer from them.",min:4},
{url:'what-is-mcp.html',img:'.jpg',date:'2026-12-28',cat:'basics',title:"What is MCP? One connector instead of many",text:"How an assistant connects to the tools you already use.",min:5},
{url:'what-are-agent-skills.html',date:'2026-12-28',cat:'basics',title:"What are agent skills? Know-how written once",text:"A skill is a folder of instructions an agent loads when a task needs it.",min:4},
{url:'what-is-an-ai-agent.html',date:'2026-12-28',cat:'basics',title:"What is an AI agent? Brain and hands",text:"A model that works in a loop: plan, act, look at the result, continue.",min:4},
{url:'ai-glossary.html',date:'2026-12-28',cat:'basics',title:"AI glossary: the words, in English and Turkish",text:"Short definitions of the AI words you keep meeting. İngilizce terimler, Türkçe açıklamalarıyla.",min:3},
{url:'salesforce-authenticator-retirement.html',date:'2026-12-28',cat:'salesforce',title:'Salesforce Authenticator retires in 2027',text:'New enrollments stop on 1 March 2027 and the app retires on 31 October 2027. What admins can do now.',min:2},
{url:'salesforce-aiforce-assistants.html',date:'2026-12-26',cat:'salesforce',title:'One Salesforce, many assistants: the “force” announcements in one place',text:'Slackforce, Claudeforce, ChatGPTforce, Geminiforce, Copilotforce and Salesforce in Grok Bot: what each one is, and its status today.',min:4},
{url:'latest-rest-api-version.html',date:'2026-12-26',cat:'salesforce',title:'Calling the newest REST API version with /latest',text:'A short address for scripts, and why production integrations should still pin a version.',min:1},
{url:'december-agents-and-builders.html',date:'2026-12-26',cat:'salesforce',title:'December on Salesforce: register your agents, and two new ways to build',text:'A date to note for MCP clients, Builder Central and Quick Pages, and a small fix worth copying.',min:2},
{url:'testing-agents.html',date:'2026-12-24',cat:'agents',title:'Test what your agent did, not only what it said',text:'A polite, correct-sounding answer can hide a wrong record update.',min:2},
{url:'agent-identity-and-permissions.html',date:'2026-12-24',cat:'salesforce',title:'Whose permissions does your agent use?',text:'Personal agents, enterprise agents and what changed in December.',min:2},
{url:'mcp-tools-on-salesforce.html',date:'2026-12-24',cat:'agents',title:'Giving agents tools: more is not always better',text:'What tool design costs, and where Salesforce fits.',min:2},
{url:'building-my-portfolio-with-ai.html',date:'2026-12-24',cat:'building',title:'Building my portfolio with AI',text:'What AI got wrong, what it did well, and what I still had to decide myself.',min:2}
];
