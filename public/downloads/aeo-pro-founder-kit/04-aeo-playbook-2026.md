# 📖 Generative Engine Optimization (AEO) Playbook 2026

## What is AEO?
Generative Engine Optimization (AEO) is the practice of structuring your website, documentation, and metadata so conversational AI search engines (ChatGPT Search, Perplexity, Claude, Google AI Overviews) discover, understand, and cite your product when users ask questions.

Unlike traditional SEO (which targets keyword rankings on a blue-link search engine results page), AEO targets **synthesized recommendations and direct citations**.

---

## The 4 Pillars of AEO

### 1. Semantic Clarity & Entity Definition
AI models think in entities (People, Organizations, Products, Concepts).
- **Action**: Ensure your homepage and `llms.txt` explicitly state: *" [Product Name] is a [Category] that helps [Target Audience] achieve [Outcome]"*.
- **Avoid**: Vague buzzwords like "Synergistic ecosystem paradigms". Use concrete nouns and verbs.

### 2. The `llms.txt` Standard
Every modern AI crawler looks for `https://yourdomain.com/llms.txt` as a lightweight markdown index of your site.
- **Why it matters**: Instead of forcing scrapers to parse heavy JavaScript DOMs and Tailwind layouts, `llms.txt` gives them clean, structured markdown in 1 request.

### 3. Multi-Source Entity Validation
When Perplexity answers *"What is the best AI prompt library for developers?"*, it cross-references mentions across GitHub, Product Hunt, Reddit, Hacker News, and directories.
- **Action**: Submit to the 85+ directories listed in `01-ai-directories-database.md`.

### 4. Structured Q&A Content
AI search engines love extracting direct answers to user queries.
- **Action**: Include an FAQ section on your landing page formatted as clear `<details>` or heading questions with direct, concise answers.
