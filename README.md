# Rohan Waghode | Portfolio

Business-themed personal portfolio for **Rohan Shirish Waghode**: MS Business Analytics candidate at ASU's W. P. Carey School of Business, working on BI, pricing analytics and applied GenAI.

It includes an **AI assistant** that answers visitors' questions about Rohan, with a hard **$2 spending cap per visitor**.

## Sections

Hero · Impact metrics · What I bring · Skills · Experience timeline · Projects (problem → approach → impact, with GitHub and paper links) · Publications (IEEE Xplore + DOI) · Education & certifications · Leadership & hackathons · Contact · AI chat assistant. Light and dark themes, responsive down to phone widths.

## Editing content

Everything lives in **[`src/portfolio.js`](src/portfolio.js)**. Edit it and the site updates. The assistant's knowledge base is generated from the same file (`lib/knowledge.js`), so it always matches the page.

To show a résumé button, set `profile.resumeLink` to a public PDF link.

## How the $2 cap works

`api/chat.js` is a Vercel serverless function that calls the Claude API (`claude-opus-5-5`, low effort, with a cached system prompt).

1. Each visitor gets an anonymous id in an HttpOnly cookie, signed with HMAC so it can't be forged.
2. Before Claude is called, the **worst-case** cost of the request is reserved atomically in Upstash Redis against three counters:
   - **Visitor:** `USER_CAP_USD`, default **$2.00**
   - **IP address** (stored only as a keyed hash): `IP_CAP_USD`, default $6.00. This stops someone from clearing cookies to get a fresh $2, while still letting a few people on one office network use it.
   - **Whole site per day:** `DAILY_CAP_USD`, default $25.00. This is a safety net for your bill.
3. If any counter would exceed its cap, the request is refused and Claude is never called.
4. After the reply, the reservation is replaced with the **exact cost** from the API's token usage. If a request fails before any output, it's refunded.
5. History is limited to 16 turns of 1,500 characters each, plus 10 requests per minute per visitor. The assistant only discusses Rohan, so it can't be used as a free general chatbot.

If Redis isn't configured, the endpoint refuses to run rather than run without a cap.

A typical answer costs about $0.01–0.03, so $2 covers roughly 60–150 questions per visitor.

## Deploy (Vercel)

1. Import this repo at [vercel.com/new](https://vercel.com/new). The framework preset is Vite.
2. Add **Upstash Redis** from the Vercel Marketplace (Storage → Upstash → Redis, free tier). It sets the Redis environment variables for you.
3. In Project → Settings → Environment Variables, add:
   - `ANTHROPIC_API_KEY`: from [console.anthropic.com](https://console.anthropic.com/)
   - `VISITOR_SECRET`: a long random string, e.g. the output of `openssl rand -base64 32`
   - Optionally `USER_CAP_USD`, `IP_CAP_USD`, `DAILY_CAP_USD` (see [`.env.example`](.env.example))
4. Redeploy. Optionally set `ALLOWED_ORIGIN` to your site URL.

Also set a monthly spend limit in the Anthropic Console as a final backstop.

## Local development

```bash
npm install
npm test        # unit tests for pricing, ledger, cookies, prompt, validation
npm run dev     # site at http://localhost:5173
```

To run the assistant locally, use `vercel dev` (serves `/api` on port 3000, which Vite proxies to) with a `.env.local` based on `.env.example`. You can set `ALLOW_MEMORY_BUDGET=1` to skip Redis.

## Credits

Section structure inspired by [developerFolio](https://github.com/saadpasta/developerFolio) (MIT), rebuilt on Vite + React 19 with a business theme.
