// The AI basics series as linked cards. A page shows it with <div class="series-map" data-current="MCP"></div>.
(()=>{
const CARDS=[{"name": "LLM", "like": "The brain", "text": "Reads, writes and reasons. It does not know your business on its own.", "color": "#8663ee", "url": "what-is-an-llm.html", "icon": "<path fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-10 6c-7-2-7-13 1-13 1-9 15-9 17 0 8 0 9 12 0 13zM-8 12h1M-13 16h1\"/>"}, {"name": "RAG", "like": "An open-book exam", "text": "Finds the relevant documents first, then answers from them.", "color": "#1fa870", "url": "what-is-rag.html", "icon": "<path fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M0 -8c-4-4-9-4-14-2v18c5-2 10-2 14 2 4-4 9-4 14-2v-18c-5-2-10-2-14 2zM0 -8v18\"/>"}, {"name": "MCP", "like": "The standard plug", "text": "One way to connect an assistant to tools and data.", "color": "#1877d2", "url": "what-is-mcp.html", "icon": "<path fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-6 -14v8M6 -14v8M-11 -6h22v4c0 14-22 14-22 0zM0 9v7\"/>"}, {"name": "Skills", "like": "The recipe book", "text": "How to do a task, written once and loaded when needed.", "color": "#d9701a", "url": "what-are-agent-skills.html", "icon": "<path fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-11 -14h22v28h-22zM-5 -6l2 2 4-4M5 -5h1M-5 5l2 2 4-4M5 6h1\"/>"}, {"name": "Agent", "like": "Brain and hands", "text": "Plans steps, uses tools, checks the result, asks before risky ones.", "color": "#c2416b", "url": "what-is-an-ai-agent.html", "icon": "<path fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13 -9a9 9 0 0 1-12 11L-8 13l-5-5L-2 -1A9 9 0 0 1 9 -13l-5 5 4 5z\"/>"}];
const css=`.series-map{display:grid;gap:12px;margin:18px 0}
.sm-card{display:flex;align-items:center;gap:16px;padding:14px 18px;border:1px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-decoration:none;transition:transform .15s,border-color .15s}
a.sm-card:hover{transform:translateY(-2px);border-color:var(--c)}
a.sm-card:focus-visible{outline:3px solid var(--c);outline-offset:2px}
.sm-card[aria-current]{border:3px solid var(--c)}
.sm-art{position:relative;flex:none;width:76px;height:86px}.sm-art img{width:100%;height:100%}
.sm-art svg{position:absolute;right:-6px;bottom:0;width:36px;height:36px}
.sm-text{flex:1;min-width:0;line-height:1.45}.sm-text strong{display:block;font-size:1.25rem}
.sm-like{display:block;font-weight:700;color:var(--c)}.sm-desc{display:block;font-size:.9rem;color:var(--muted)}
.sm-tag{flex:none;align-self:flex-start;border-radius:99px;padding:2px 12px;font-size:.78rem;font-weight:800;border:1px solid var(--line);color:var(--muted)}
.sm-card[aria-current] .sm-tag{background:var(--c);border-color:var(--c);color:#fff}
@media(max-width:520px){.sm-card{gap:12px;padding:12px}.sm-art{width:54px;height:62px}.sm-art svg{width:28px;height:28px}.sm-tag{display:none}}
@media(prefers-reduced-motion:reduce){.sm-card{transition:none}}`;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
document.querySelectorAll('.series-map').forEach(box=>{
  CARDS.forEach((c,i)=>{const here=c.name===box.dataset.current,card=el(here?'div':'a','sm-card');card.style.setProperty('--c',c.color);
    if(here)card.setAttribute('aria-current','page');else card.href=c.url;
    const art=el('span','sm-art'),pic=el('img'),text=el('span','sm-text');pic.src='../mascot.svg';pic.alt='';
    art.append(pic);art.insertAdjacentHTML('beforeend',`<svg viewBox="-26 -26 52 52" aria-hidden="true"><circle r="24" fill="${c.color}" stroke="#fff" stroke-width="3"/>${c.icon}</svg>`);
    text.append(el('strong','',c.name),el('span','sm-like','= '+c.like),el('span','sm-desc',c.text));
    card.append(art,text,el('span','sm-tag',here?'This post':'Read part '+(i+1)));box.append(card)});
});
const style=el('style','',css);document.head.append(style);
})();
