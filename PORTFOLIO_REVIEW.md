# Eric Martin portfolio review

Reviewed November 27, 2026. The repositioning is implemented in the existing Astro repository and verified locally. Production deployment requires Eric’s separate authorization.

## Positioning and information architecture

The homepage introduces Eric as a **Commercial Growth & Technology Leader**. The original professional photograph accompanies the requested headline, “I grow businesses through relationships, strategy, and technology.” Commercial Experience and Resume are the primary actions. The four commercial figures follow the hero immediately.

The next sections move from commercial growth, operational leadership, and technology to customer case studies, sales philosophy, six industries, the enterprise AI lifecycle, career history, and a personal introduction. Visitors can understand which work Eric won, what he delivered, and why he built the software before opening a project page.

| Area | Changes |
| --- | --- |
| Home and shared navigation | Added the seven requested primary destinations. Kept skills, Eden, field notes, and the Console accessible through secondary links. |
| Commercial Experience | Added `/commercial` with a first-person sales philosophy, eight stages from account selection through expansion, and examples of how Eric applied them. |
| Professional cases | Reworked `/work` around Atlas-Beren Systems, Kansas Electric, and Vale, followed by Quality Solutions and Sedgwick County 911. Retained the forecasting and lead-routing cases and the older Kansas Electric entry point. |
| Technology & AI | The project index at `/technical-projects` links to Atlas-Beren Console at `/abs-tooling`, the company website case, four enterprise AI projects, and internal sales and field tools. Each technical record identifies the customer, problem, business relevance, build, outcome, implementation, and evidence. |
| Skills, About, and Contact | Placed sales and business development first, linked capabilities to evidence, and included music and game development in the personal narrative. Centralized the current Newton contact details and company and LinkedIn destinations. |
| Resume | Rebuilt the HTML and two-page PDF from shared career data. The original download address and older filenames now serve the current text-readable PDF. The HTML retains its on-demand PDF preview. |
| Eden and field notes | Positioned Eden as product stewardship, community feedback, and live-service engineering. Retained its technical detail and the practical field-reporting article. |
| Discovery | Added per-page canonical URLs, social metadata, Person and page structured data, a generated sitemap, and its robots declaration. The sitemap includes 27 indexable pages. |

## Commercial accomplishments and attribution

| Published figure | Published label | Context and ownership |
| --- | --- | --- |
| **$2M** | Closed in 60 days | Kansas Electric. New work Eric personally closed. |
| **$100M+** | Presented opportunities | Kansas Electric, 2025. Opportunities the company presented to customers. |
| **$200M+** | Forward pipeline | 24-month outlook. Potential Kansas Electric work in the forward pipeline. |
| **~$4M** | Annual scale | Vale Field Services. The company reached approximately this annual revenue scale within 18 months. |

The incoming homepage displayed three figures. The prior resume and Kansas Electric case already recorded the presented-opportunities figure. The homepage now displays all four measures with the exact values, labels, and context requested. Closed work, proposed opportunities, and pipeline are independent measures.

- **Atlas-Beren Systems.** The founder case follows Eric’s own market development, prospecting, discovery, proposals, pricing, and delivery. ABS Console demonstrates the product and the operational work behind that offer. The company site and portfolio illustrate how a buyer can evaluate an engagement. [Company website](https://www.atlas-beren-systems.com/)
- **Kansas Electric.** A relationship built at Vale helped Eric win Walmart emergency lighting and relay work in the Midwest and Southeast. He stayed involved with the customer and the project managers. The case also covers marketing, forecasting, coordination with Rensenhouse, the 2025 Automation Fair in Chicago, and development and commercial positioning of portable 480V power distribution panels. Eric’s Siemens and Rockwell resume versions support the industrial details.
- **Estimating.** The case uses **“From hours to minutes”** for document review and takeoff preparation. Estimators checked the quantities against source documents and validated the final estimate. The earlier accuracy and time-reduction percentages were removed. All 11 original Kansas Electric product screenshots and their supporting implementation details are available after the commercial story.
- **Vale Field Services.** The case covers customer acquisition, proposals, national installations, 35 employees, four field supervisors, and coordination of up to ten teams on busy nights. The customer and brand examples identify programs Eric led or supported. Individual origination is claimed only where the record supports it.
- **Quality Solutions and Sedgwick County 911.** The cases document commercial facilities delivery and four years as a Communications Training Officer, respectively. The regional public safety relationships are presented as operational coordination and training experience.

## Project evidence

| Project | Evidence and limits |
| --- | --- |
| Atlas-Beren Console | Flagship platform with a public demo. Preserved seven modules, architecture notes, screenshots, and nine public Studio demos. The screenshot selector is now on the flagship page. Sample workflows, provider configurations, and tenant-specific validation are identified in context. |
| Asterline | **In Development**. The command-center screenshot and source walkthrough use 300 fictional accounts and 210 days of history. Simulated intervention outcomes are labeled. |
| Parallax | **In Development**. The sample report uses synthetic data. The eight-task verification concerns prepared submissions passing defined checks. It does not measure employee productivity or realized financial returns. |
| Runewright | **In Development**. The offline CLI ties findings to repository evidence. The score change from 88 to 89 comes from a test repository following a reviewed instruction change. |
| Nightglass | **In Development**. The wrong-route case moved from four to five passing checks in a simulated replay. Timing and cost figures in replay are projections. |
| Company website and Eden | The Atlas-Beren website case distinguishes the current consulting offer from earlier pricing, demo flows, and screenshots. Eden’s approximately 30,000 players refers to community scale. It is not a concurrent-player or registered-account figure. |

The enterprise AI diagram connects five decisions from repository readiness to applied business operations. It describes complementary uses. The source evidence does not establish a production integration across all five products.

## Career record and verification items

| Employer | Title used | Dates shown |
| --- | --- | --- |
| Atlas-Beren Systems | Founder & Principal Systems Architect | Jan 2026 to present |
| Kansas Electric, Inc. | Director, Business Development & Technical Systems | Oct 2024 to Dec 2025 |
| Vale Field Services | Head of Strategic Operations | Jul 2019 to Oct 2024 |
| Quality Solutions, Inc. | Construction Project Manager | 2016 to 2019 |
| Sedgwick County 911 | Communications Training Officer | Four years |

The previous HTML resume and the June and August resume versions support the Principal and Director titles. Other versions use “Founder & Chief Systems Architect” and “Business Development Manager.” The revision retains the existing portfolio titles. The documented 911 tenure is four years, with no start or end years assigned.

The previous website called Eric Vale’s first employee. Two archived resumes call him employee number two. “Joined at the outset” preserves the supported account without choosing a founder-counting convention. The 18-month annual revenue milestone and growth to 35 people remain explicit.

The existing LinkedIn URL appears in the original portfolio commit and the prior live site. LinkedIn returned HTTP 999 to automated verification, so the profile’s current contents could not be independently checked. The existing address was retained. [LinkedIn profile](https://www.linkedin.com/in/eric-m-53b374174/)

## Maintenance and validation

The profile, contact information, performance metrics, disciplines, and industries live in `src/data/profile.ts`. Career and skills data are in `src/data/career.ts` and `src/data/skills.ts`. Astro validates case and project content using `src/content/config.ts`. The five permitted project statuses are defined in `src/data/project-status.ts`.

The ATS-readable PDF can be regenerated from the same source as the HTML with `python scripts/export-resume.py` using ReportLab and a Node runtime with TypeScript stripping. The canonical PDF is `public/Resume - Eric Martin.pdf`. Astro emits compatibility downloads, including the encoded ampersand in an earlier published URL.

| Check | Result |
| --- | --- |
| Production build, types, lint | Astro generated 29 HTML pages, including the redirect and 404 page. Astro Check reported zero errors, warnings, or hints. ESLint passed. |
| Regression tests | Four Node test groups passed against the built site. Coverage includes links and fragments, image sources, unique IDs and titles, metadata, sitemap parity, exact metrics and navigation, project statuses, and PDF contents across aliases. Run `npm run lint`, `npm run check`, and `npm test` to repeat. The test command builds first. |
| Static audit | Checked 1,022 internal link and anchor occurrences and 38 image elements across all 29 pages. Zero errors. |
| Desktop, mobile, and keyboard | Inspected the desktop hero and four-column metric strip, reviewed the 390px mobile homepage, and checked 20 linked destinations at 320px for horizontal overflow. Verified a visible keyboard focus indicator, skip-to-content focus, mobile menu activation and Escape focus return, resume preview activation, and the Console screenshot switcher. |
| PDF | Visually reviewed both letter-size pages and matched all 34 source content records against extracted text. All 12 tested local download URL spellings returned HTTP 200 and the same file hash. |
| External links | The company homepage and all nine Console demo destinations returned HTTP 200. The Field Lens fragment exists on its target page. LinkedIn’s access limit is recorded above. |
| Dependency baseline | npm reported the same nine advisories against the original and final lockfiles, including one critical advisory on the existing Astro dependency line. The registry’s proposed fixes include major-version changes. The existing framework migration remains a separate engineering decision. |
