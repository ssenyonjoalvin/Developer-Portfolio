# QA Report: Ssenyonjo Alvin Portfolio

**Result: FAIL**: 21 checks run, 17 PASS, 4 FAIL. Six failures logged: one minor layout bug, one claim about Munrobe that has not been confirmed, one wording issue that implies he has graduated, and three groups of copy that states more than the verified facts.

Reviewed on 2026-12-12 against the production preview at http://localhost:4173. I rebuilt `dist/` with `npm run build` and drove the site with headless Chrome (puppeteer-core).

## Checks

| # | Check | Result |
|---|-------|--------|
| 1 | `npm run build` (tsc + vite) exits 0, no errors | PASS |
| 2 | `npm run lint` exits 0, no errors or warnings | PASS |
| 3 | Home section order: home, about, skills, experience, projects, research, education, contact | PASS |
| 4 | No phone, date of birth, student or registration number, grades, O/A-level results or salary in `dist/` HTML/JS/CSS or on rendered pages | PASS |
| 5 | No "brodrigues", "years of experience", "Graduated", "passionate" or "hardworking" | PASS (but see F3) |
| 6 | No proprietary code, schemas, client names or internal URLs (only third-party logo/licence metadata URLs in the bundle) | PASS |
| 7 | No invented metrics, users, revenue, awards or certifications | PASS |
| 8 | Every claim stays within the verified facts | **FAIL** (F2, F4, F5, F6) |
| 9 | Education does not imply he has graduated | **FAIL** (F3) |
| 10 | SmartWaste labelled "Concept / Proposed" and "Not yet built" | PASS |
| 11 | Nav anchors resolve (`/#about` … `/#contact`, `#projects`, `#contact`, `#main`) | PASS |
| 12 | All 4 case-study routes load. Unknown slug, `/projects/munrobe-nature-resort` and `/foo/bar` show "Page not found" | PASS |
| 13 | "Next project" links go round in a loop (AIQE → Android → JAB → Tarto → AIQE). Scroll resets to top. "All projects" back link lands on `#projects` | PASS |
| 14 | CV link uses `download`, `/Ssenyonjo-Alvin-CV.pdf` returns 200 `application/pdf`, and the file exists in `dist/` | PASS |
| 15 | GitHub/LinkedIn hrefs match the verified facts exactly and use `target=_blank rel="noopener noreferrer"`. mailto is correct | PASS |
| 16 | No console errors, warnings, failed requests or 4xx on `/`, the 4 case studies or the 404 page | PASS |
| 17 | No horizontal overflow at 360 / 768 / 1024 / 1440 | **FAIL** (F1, 1024 only) |
| 18 | Keyboard: skip link is the first Tab and moves focus to `<main>`. Ctrl+K opens the palette (`role=dialog`, `aria-modal`, combobox focused). Arrow keys move `aria-activedescendant`, typing filters, Enter goes to the section, Escape closes. Focus outline is a 2px solid ring. Skill tabs support Left/Right arrows with roving tabindex. Accordion buttons have `aria-expanded`. Mobile menu has `aria-expanded` and closes with Escape | PASS |
| 19 | prefers-reduced-motion: no intro overlay, h1 at opacity 1, no text left below opacity 0.5 after scrolling | PASS |
| 20 | Semantics: one h1 per page, h2 then h3 order, landmarks header / nav[Primary] / main / footer, both `<img>` have descriptive alt text, no unnamed buttons or links, no duplicate ids | PASS |
| 21 | Phone appears only in the CV PDF | PASS (user's choice: `public/Ssenyonjo-Alvin-CV.pdf` holds the phone number and O/A-level results) |

## Failures

1. **F1: The page is 6px too wide at 1024px.** Low severity.
   - **Where:** `src/sections/Skills.tsx:34`, URL `/` at 1024px wide.
   - **Evidence:** At 1024 the page measures `scrollWidth = 1030` against `clientWidth = 1024`. The cause is the hidden "Where I used it" tooltips on chips in the fifth grid column (JSF, JPA, SQL, CSS at `lg:grid-cols-5`). Their right edge sits at 1030px because of `sm:left-1/2 sm:w-max sm:max-w-[240px] sm:-translate-x-1/2`.
   - **Impact:** `body { overflow-x: clip }` (`src/styles/index.css:55`) is propagated to the viewport, so users cannot scroll sideways with the wheel or with focus (I tested both). However, the tooltip is cut off on the right when you hover or focus those chips, and `window.scrollTo` can still shift the page 6px.
   - **Fix:** For the last-column chips, anchor the tooltip to the right (`right-0 left-auto translate-x-0`). Alternatively, cap its width with `sm:max-w-[min(240px,calc(100vw-2rem))]` and keep it inside the card's bounds. Adding `overflow-x: clip` to `html` as well would also hide the overflow.

2. **F2: The site implies Alvin built the Munrobe website, which is unconfirmed.**
   - **Where:** `src/data/projects.ts:195-197`.
   - **Evidence:** It is listed with `category: 'Independent'` and the summary *"Website and digital presence for Munrobe Nature Resort."* Under the heading "Featured projects / ALSO", with an "Independent" chip, this reads as if he built it. The verified facts say his contributions are unconfirmed, and `TODO_USER` in `profile.ts:141` agrees.
   - **Fix:** Hide the entry until he confirms what he did. Or relabel it neutrally, for example "Contributed to the Munrobe Nature Resort website (details to follow)", and drop the "Independent" category.

3. **F3: The copy implies he has finished his degree.**
   - **Where:** `src/data/profile.ts:44` and `index.html:49`.
   - **Evidence:** About says *"I studied Software Engineering at Makerere University (2022 to 2026)."* The past tense "studied" says the degree is complete. The JSON-LD in `index.html` also declares `"alumniOf": { "@type": "CollegeOrUniversity", "name": "Makerere University" }`, which is an "alumni" claim.
   - **Fix:** Use "I study / I am completing a BSc in Software Engineering at Makerere University (2022 to 2026)". In the JSON-LD, either drop `alumniOf` or replace it with an `EducationalOccupationalCredential` or `affiliation`.

4. **F4: The "Where I used it" tooltips name projects the facts don't tie to those skills.**
   - **Where:** `src/data/skills.ts`.
   - **Evidence** (line numbers are positions in the file):
     - l.27 Spring Boot: *"Backend services at Pahappa"*. The Pahappa facts say "Spring", not Spring Boot.
     - l.85 Database design: *"Tarto Cakes product and category model"*.
     - l.93 React: *"Tarto Cakes (Next.js) and this portfolio"*.
     - l.99 JavaScript: *"Tarto Cakes and web projects"*.
     - l.105 and l.111 HTML/CSS: *"Big Data Lab web platform and Tarto Cakes"*. The facts never say which technology the lab platform used.
     - l.117 PrimeFaces: *"Job Adverts Booster and Pahappa HR UI"*. Pahappa HR UI is not stated.
     - l.135 Podman: *"Container workflows"*.
     - l.141 Tomcat: *"Application server for Java web apps"*.
     - l.143 IntelliJ: *"Primary Java IDE"*.
     - l.61 Embeddings: *"Retrieval for AI features at Pahappa"*.
     - l.62 RAG: *"…and Pahappa AI features"*.
   - **Why it matters:** The section intro (`profile.ts:115`) promises *"Tools I have used in real work"*, so each of these mappings reads as a factual claim.
   - **Fix:** Have Alvin confirm each mapping. Until then, use only mappings the facts support (for example Hibernate/JSF/JPA/MySQL → Pahappa HR, Retrofit/Room/MVVM → PahappaHR Android, Qdrant → AI Query Engine) and give the rest a neutral line or no tooltip.

5. **F5: The case studies include implementation details that are not in the facts.**
   - **Where:** `src/data/projects.ts`.
   - **Evidence:**
     - l.125 Job Adverts Booster: *"…without a separate login or a jarring switch to another site."* Single sign-on behaviour is not verified.
     - l.138: *"Payment calls live in the service layer rather than the browser, keeping gateway credentials off the client."* This is an unverified architecture claim about proprietary code.
     - l.81 and l.105 PahappaHR Android: *"reach HR self-service from their phones"* and *"brings attendance and HR self-service"*. The facts list only clock-in/out, GPS attendance, caching and language support.
     - l.169 Tarto: *"I designed, built and deployed the site."* Plausible for an independent project, but the scope is not stated in the facts.
     - l.38 and l.127: role lines for AIQE and JAB. Their own `TODO(user)` comments say scope is unconfirmed, yet AIQE ("Built as part of my work") implies he built it.
   - **Fix:** Remove or soften the unverified specifics, for example "Payments are handled through a server-side payment-gateway integration". Have Alvin confirm his role and the "Challenges and decisions" text, as `TODO_USER` (`profile.ts:146`) already asks.

6. **F6: Leadership details and job preferences go beyond the facts.**
   - **Where:** `src/data/experience.ts:47-53` and `src/data/profile.ts:60` and `:96`.
   - **Evidence:**
     - The Class Representative entry adds a summary and three bullets: *"Liaison between students and the university administration"*, *"Represented classmates' concerns…"*, *"Coordinated class activities and shared academic information."*, *"Kept communication within the class clear and timely."* The facts only say "Class Representative (leadership)".
     - The status sub-line *"Local and international"* and the contact text *"…graduate programmes and collaborations, locally and internationally"* are preferences that are not in the facts.
   - **Fix:** Reduce Class Rep to the role title plus a generic line such as "Student leadership role", or have Alvin confirm the bullets. Confirm or drop "local and international" and "graduate programmes".

## Non-blocking observations

- Experience accordion: when a panel is collapsed it is removed from the DOM, so `aria-controls="exp-panel-…"` on those buttons points to an id that does not exist (`src/sections/Experience.tsx:61`). Keep the panel mounted with `hidden`, or set `aria-controls` only when it is open.
- Every skill chip is a focusable `div` with no role (`Skills.tsx:18-21`). That means about 32 extra Tab stops between the hero and Experience. Consider one focus stop per tab panel, or `role="listitem"` with the tooltip text shown inline.
- Under 640px the hero floating card is offset `-right-3` and is clipped by 3px at 360 (`DIV.absolute -right-3 bottom-4`). It does not cause page overflow.
- `og:image` and `twitter:image` are relative (`/og-image.png`). Social scrapers need absolute URLs, and there is no canonical or og:url yet (pending SITE_URL, already in `TODO_USER`).
- The 404 page keeps the default document title. Consider "Page not found · Ssenyonjo Alvin". The preview server returns HTTP 200 for unknown routes (normal for an SPA).
- Hero terminal snippet (`src/data/terminal.ts`): `@AiQueryable(description = "Staff records")` invents a `description` attribute for the employer's annotation. It is labelled illustrative, but it suggests a real API signature. Consider `@AiQueryable` with no arguments.
- About stat "3 AI / RAG technologies" is filler rather than a real metric. It is accurate but adds little.
- Hero line *"I build practical, scalable software for real users."* is mild marketing tone, not a factual problem.
- The CV PDF contains the phone number and O/A-level results by the user's choice. `TODO_USER` notes the "Inten" → "Intern" typo in it.
- The Projects filter uses `aria-pressed` toggle buttons, which is appropriate. Skills uses the tabs pattern correctly.

---

## Resolution (orchestrator, after QA)

Re-verified: lint and build pass; 0px horizontal overflow at 360 / 768 / 1024 / 1440 on home and case studies; no console errors; `/#projects` deep link lands under the nav with and without reduced motion.

| # | Status | Change |
|---|--------|--------|
| F1 | Fixed | Last-column skill tooltips open leftward (`.skill-grid`/`.skill-tip` rules in `index.css`); `overflow-x: clip` on `html` too. |
| F2 | Fixed | Munrobe marked `draft: true` and hidden until contributions are confirmed. |
| F3 | Fixed | "I am completing a BSc…"; JSON-LD `alumniOf` replaced with `affiliation`. |
| F4 | Fixed | Tooltips limited to verified facts (Alvin's CV + brief). React/JS/HTML/CSS tooltips kept: Tarto Cakes uses Next.js (React) and the Big Data Lab web platform is verified. Confirmation added to `TODO_USER`. |
| F5 | Fixed | Removed unverified phrasing (separate login, server-side credentials, "HR self-service"); role lines for AI Query Engine and Tarto Cakes neutralised with `TODO(user)` to confirm scope. |
| F6 | Kept (verified) | Class Representative bullets and "locally and internationally" come from Alvin's own CV (QA did not have it); bullets reworded to mirror the CV. |
| Minor | Fixed | `aria-controls` only when panel exists; 404 page title; `@AiQueryable` snippet no longer invents an attribute; hero card clip at 360px. |
| Minor | Open | Skill chips stay focusable so keyboard users can read the tooltip; relative `og:image` and missing canonical resolve once `SITE_URL` is set. |
