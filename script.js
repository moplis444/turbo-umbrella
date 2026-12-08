const prompts = [
  {category:"Writing",title:"Write a professional email",desc:"Create a clear, polished email for any situation.",prompt:"Act as an expert communication assistant. Write a professional email about [SUBJECT] to [RECIPIENT]. The goal is [GOAL]. Use a [TONE] tone, keep it [LENGTH], and include a clear next step. Ask me for missing details before drafting."},
  {category:"Writing",title:"Improve my writing",desc:"Make your text clearer without losing your voice.",prompt:"Act as an experienced editor. Improve the text below for clarity, grammar, flow, and impact while keeping my original meaning and voice. Explain the most important changes briefly. Text: [PASTE TEXT]"},
  {category:"Writing",title:"Turn notes into a post",desc:"Transform rough ideas into a social media post.",prompt:"Act as a social media copywriter. Turn these notes into an engaging [PLATFORM] post for [AUDIENCE]. Start with a strong hook, use a natural tone, make the value clear, and finish with a relevant call to action. Notes: [YOUR NOTES]"},
  {category:"Business",title:"Build a business idea",desc:"Explore an idea, audience, offer, and first steps.",prompt:"Act as a practical startup mentor. Help me develop this business idea: [IDEA]. Identify the target customer, the problem it solves, a simple offer, possible ways to earn revenue, and 5 low-cost steps to validate it. Be realistic and point out risks."},
  {category:"Business",title:"Write a product description",desc:"Explain the value of a product in a compelling way.",prompt:"Act as an ecommerce copywriter. Write a persuasive but honest product description for [PRODUCT]. Target customer: [AUDIENCE]. Main benefits: [BENEFITS]. Include a headline, short description, 3 benefit bullets, and a call to action. Do not invent product claims."},
  {category:"Business",title:"Plan a marketing campaign",desc:"Get a simple campaign plan for a product or service.",prompt:"Act as a marketing strategist. Create a 2-week marketing plan for [PRODUCT/SERVICE], targeting [AUDIENCE], with a budget of [BUDGET]. Suggest content ideas, channels, a posting schedule, and ways to measure results. Prioritize practical low-cost actions."},
  {category:"Study",title:"Explain anything simply",desc:"Understand a difficult topic with clear examples.",prompt:"Act as a patient teacher. Explain [TOPIC] to me as a [LEVEL] student. Use simple language, break it into small steps, give one everyday example, and finish with 5 questions to test my understanding. Do not skip important concepts."},
  {category:"Study",title:"Create a revision plan",desc:"Organize study time before an exam.",prompt:"Act as a study coach. Build a revision plan for [SUBJECT/EXAM] over [NUMBER] days. I can study [HOURS] per day. Divide topics into sessions, include short breaks, active recall, and practice questions. Ask what topics I need to cover if I have not listed them."},
  {category:"Study",title:"Make flashcards",desc:"Convert your lesson into quick revision cards.",prompt:"Turn the lesson below into useful flashcards. Each card should have one short question on the front and a concise answer on the back. Focus on key definitions, concepts, dates, and examples. Avoid duplicates. Lesson: [PASTE LESSON]"},
  {category:"Creative",title:"Generate content ideas",desc:"Find fresh ideas for videos, posts, or articles.",prompt:"Act as a creative content strategist for the niche [NICHE]. My audience is [AUDIENCE] and my platform is [PLATFORM]. Give me 20 original content ideas. For each, include a hook and a one-sentence outline. Avoid generic or repetitive suggestions."},
  {category:"Creative",title:"Create a story outline",desc:"Turn a basic idea into a structured story.",prompt:"Act as a story development coach. Help me build a [GENRE] story about [IDEA]. Create a compelling main character, their goal, the main conflict, important turning points, and a satisfying ending. Give me an outline before writing the full story."},
  {category:"Productivity",title:"Break down a big task",desc:"Turn an overwhelming goal into manageable actions.",prompt:"Act as a productivity coach. Help me complete this goal: [GOAL]. Break it into small actionable tasks, arrange them in a sensible order, estimate the time needed, identify what I need, and tell me the best first 15-minute action."}
];

const grid = document.querySelector("#prompt-grid");
const search = document.querySelector("#search");
const filters = document.querySelector("#filters");
const count = document.querySelector("#prompt-count");
const empty = document.querySelector("#no-results");
const toast = document.querySelector("#toast");
let category = "All";
let toastTimer;

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = prompts.filter(p =>
    (category === "All" || p.category === category) &&
    (p.title + " " + p.desc + " " + p.category).toLowerCase().includes(query)
  );
  count.textContent = visible.length;
  empty.hidden = visible.length !== 0;
  grid.innerHTML = visible.map((p) => {
    const index = prompts.indexOf(p);
    return `<article class="prompt-card">
      <div class="card-meta"><span class="category">${p.category}</span><span class="card-number">PROMPT ${String(index + 1).padStart(2,"0")}</span></div>
      <h3>${p.title}</h3><p>${p.desc}</p>
      <div class="card-actions"><button class="copy-btn" data-index="${index}">Copy prompt ↗</button><button class="view-btn" data-index="${index}">Preview</button></div>
    </article>`;
  }).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

async function copyPrompt(index) {
  try {
    await navigator.clipboard.writeText(prompts[index].prompt);
    showToast("Prompt copied — paste it into your AI chat!");
  } catch {
    showToast("Clipboard unavailable. Open Preview to copy the text manually.");
  }
}

grid.addEventListener("click", (event) => {
  const copy = event.target.closest(".copy-btn");
  const preview = event.target.closest(".view-btn");
  if (copy) copyPrompt(Number(copy.dataset.index));
  if (preview) {
    const p = prompts[Number(preview.dataset.index)];
    window.alert(`${p.title}\n\n${p.prompt}`);
  }
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;
  category = button.dataset.category;
  filters.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  render();
});
search.addEventListener("input", render);
render();
