# Content guide

How everything on this portfolio is written, so every new project, post or role looks and
reads the same, and works for Google and AI search.

Golden rules, for everything:

1. **Real facts only.** Every number must be measured and checkable (a repo, a report, a test).
   If something is an estimate, say so. Never invent users, clients, prices or reviews.
2. **Plain words.** Write for a recruiter or a small-business owner, then add depth for engineers.
3. **Numbers beat adjectives.** "94.5% mAP50 on unseen footage" instead of "highly accurate".
4. **One fact, one place.** Text lives in `src/data/*.js`; pages only lay it out.

---

## Adding a project (a case study)

Add one entry to `src/data/projects.js`. The page `/projects/<slug>`, its search title and
description, its structured data (project + FAQ), the sitemap and the home page card are all
built from it. Then add one line to `public/llms.txt` under "Projects".

### The boxes

| Box | Length | How to write it | Example (AquaPense) |
|---|---|---|---|
| `slug` | 1–4 words | lowercase-with-dashes, the name people search | `aquapense` |
| `title` | | the project's name | AquaPense |
| `subtitle` | 1 line | what it is | Smart Fish Feeder: Final Year Project |
| `seoTitle` | ≤ 45 chars | name + main keyword (the site adds " — Ahmad Ali Javed") | AquaPense: YOLO fish detection feeder |
| `metaDescription` | 120–155 chars | starts "Case study:", says what it does, includes 1 number and the main keyword | Case study: a fish feeder that watches the fish… 94.5% mAP50… |
| `timeline` | | month–month or year | Sep 2026 – Present |
| `updated` | YYYY-MM-DD | the day the page last changed. **Change it on every edit**: it drives the sitemap date and the automatic Bing ping | 2026-12-21 |
| `role` | 1 line | what **you** did | Data pipeline, sensing and hardware… |
| `team` | | "Solo" or "Team of N" (+ partner) | Team of 3, NUST SEECS with NARC |
| `description` | 1 paragraph | the home page card | |
| `techStack` | 5–12 items | most important first | Python, PyTorch, YOLO11… |
| `caseStudy.problem` | 2–3 sentences | **who** has the problem and **what it costs them**. No tech words. | Feed is up to 40% of what a fish farm spends… |
| `caseStudy.solution` | 2–3 sentences | what you built, in plain words | A feeder that looks before it feeds… |
| `caseStudy.myRole` | 2–4 sentences | your part; name the team when there is one | My part is sensing and hardware… |
| `caseStudy.howItWorks` | 3–6 steps | each step: a 1-word `title` + 1–2 sentence `text` | Record → Detect → Measure → Decide → Watch |
| `caseStudy.results` | 3–6 items | `value` (short: a number) + `label` (what it means). Measured only. | 94.5% · mAP50 on a feed the model never saw |
| `caseStudy.lessons` | 1–3 items | what went wrong, what you changed, what's still open (optional, recommended) | Our first model scored 98.5%, but… |
| `caseStudy.faqs` | 2–4 Q&As | questions people actually type into Google; answer in 1–3 sentences that work on their own | How accurate is YOLO11 at detecting fish? |
| `github`, `live`, `blog`, `image` | optional | `image` is a file in `/public`, ideally 1917×827 | `/devlens.png` |

### Checklist before publishing

- [ ] `seoTitle` ≤ 45 characters, `metaDescription` 120–155 characters
- [ ] `updated` set to today (also `SITE_UPDATED` / `HIRE_UPDATED` in `src/app/sitemap.js` if the home or hire page changed, and `updated` on a blog post you edit)
- [ ] Every result is real and you could show where it came from
- [ ] FAQ questions read like real Google searches
- [ ] Line added to `public/llms.txt`
- [ ] `npm run build` passes
- [ ] After deploy, automatic: the sitemap shows the new date (Google re-crawls changed pages first) and the
      **IndexNow** GitHub Action tells Bing about every page updated in the last 3 days
      (`.github/workflows/indexnow.yml`; check it under the repo's Actions tab)
- [ ] Optional, for important new pages: Search Console → URL inspection → **Request indexing**
- [ ] Share it on LinkedIn, and link the page from the project's GitHub README

---

## Adding a blog post

1. Add the post's details to `src/data/blog.js` (`slug`, `title`, `seoTitle` ≤ 60, `description` ≤ 160,
   `date`, `readTime`, `summary`, `tags`).
2. Create `src/app/blog/<slug>/page.jsx`; copy the structure of an existing post.
3. Structure: a hook with a real number → the problem in plain words → what you did → results with
   numbers → what didn't work → what's next. Technical depth goes after an "Under the hood" break.
4. Add a line to `public/llms.txt` under "Blog", link the post from the related project (`blog` box),
   then request indexing.

## Adding experience, skills or publications

Edit the matching file in `src/data/` (`experience.js`, `skills.js`, `publications.js`,
`certifications.js`). Keep the same fields as the existing entries. If a new skill or service changes
what you offer, update `/hire` (`src/app/hire/page.jsx`) and the `knowsAbout` list in `src/lib/seo.js`.
