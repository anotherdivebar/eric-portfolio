# Maintaining Eric Martin’s portfolio

The portfolio is a static Astro site. Hiring pages share typed records and case studies. The repository also holds the source used to regenerate the downloadable résumé.

## Where to edit

| Change | Source | Where it appears |
| --- | --- | --- |
| Name, location, email, phone, portfolio or company URL | `src/data/profile.ts` → `contact` | Contact page, navigation, footer, résumé, structured data, canonical host, sitemap and robots |
| Professional identity, headline, availability | `src/data/profile.ts` → `positioning` | Home, résumé and metadata. The longer employment statement lives in `src/pages/about.astro`. |
| Verified personal profiles | `socialProfiles` in `src/data/profile.ts` | Add a LinkedIn or GitHub label and the confirmed URL. The footer, Contact, HTML résumé, PDF generator, structured data and click handler use these entries. |
| Employer, role, dates, responsibilities | `src/data/career.ts` → `career` | Home timeline, Experience, résumé, PDF, case headings. Put current employment first. Eden’s overlapping role is maintained separately in the same file. |
| Professional summary and ongoing Eden experience | `resumeSummary` and `edenExperience` in `src/data/career.ts` | HTML and PDF résumés. Eden’s shared record also supplies its dates and title on the timeline and case study. |
| Quantified accomplishments | `measures` and `homeMeasures` in `src/data/profile.ts` | Metric strips on Home, case studies and role pages. Each record specifies a value, label, context and case. Check narrative mentions in the case and career record when a figure changes. |
| Featured work | `featuredCases` in `src/data/profile.ts` | Home and Case Studies ordering |
| Case summaries, visuals, evidence and technical detail | `src/content/case-studies/*.mdx` | Case detail, listings and role pages. Frontmatter is validated in `src/content/config.ts`. The filename determines the URL. |
| Role-specific priorities | `src/data/roles.ts` | One entry defines a route, its heading and metadata description, ordered case and measure references, capabilities, career context and next action. |
| Capabilities | `src/data/skills.ts` | Skills page and both résumés |
| Technical project evidence | `src/content/technical-projects/*.mdx`, `src/data/abs-console.ts` | Engineering project pages and the Console module guides |
| Page metadata, share image and analytics initialization | `src/layouts/Base.astro`, `public/images/eric-martin-portfolio.jpg`, `src/scripts/engagement.ts` | All indexable pages. The social image is a 1200 × 630 composition using Eric’s real photograph. |
| Allowed attribution values | `src/data/attribution.ts` | Campaign parameters accepted by the analytics integration |

For a substantial new case, open with the problem, personal responsibility and demonstrated outcome. Use the body for implementation decisions, tradeoffs and evidence. Give each screenshot an accurate caption and dimensions. Documents, links and metrics in a sample workspace should identify their sample status. Review originals and responsive derivatives before placing them in `public`, because Astro publishes every file there. Run `npm run images:optimize` after adding an eligible PNG or JPEG source.

## Updating the résumé

1. Edit the career, profile and skills records. Review the case study for the same role.
2. Run `python scripts/export-resume.py` with ReportLab installed and Node 24 on the path. This replaces `public/Resume - Eric Martin.pdf`.
3. Open the PDF and inspect every page, including dates, page breaks, contact links, and the last line. Check the browser’s print preview on `/resume`.
4. Run the production tests. The generated legacy filenames must return bytes identical to the current PDF. PDFs already downloaded by other people will remain their earlier copies.

## Application links and measurement

Choose the hiring perspective first. Add an approved campaign name and the source `application`. For example, after an authorized release:

```text
/solutions?utm_source=application&utm_campaign=forward_deployed_engineering
/operations?utm_source=application&utm_medium=link&utm_campaign=operations_leadership-17&utm_content=cover_letter
```

Prepend the portfolio origin in `contact.portfolioUrl` to share a complete URL. The optional numeric suffix of one to four digits can match a row in a private application tracker. Keep the employer, job posting, correspondence, and outcome in that tracker. Use generic role or channel values in shared URLs and omit names, email addresses and other personal identifiers. Unrecognized values are dropped. Add a new generic campaign in `src/data/attribution.ts` when needed.

Approved attribution persists in session storage for the tab. A new tagged visit replaces the saved tags. Storage-disabled browsers retain attribution on the landing page. Web Analytics receives the canonical page path and approved tags. Speed Insights receives the path alone.

| Website signal | Interpretation |
| --- | --- |
| Page views, Role view, Case study view, Resume view | Visits to the corresponding content, including which role or case was opened |
| Resume download | Someone activated a download link. Direct PDF requests and later reading are outside that event. |
| Contact click | Activation of an email or phone link. The channel is recorded. Address, number, message and call outcome are excluded. |
| Social profile click | Activation of a published, verified profile link |
| Demo interaction | A visitor opened a demo or used the local walkthrough or screenshot controls. Activity after leaving for another site is outside the portfolio’s view. |
| Speed Insights | Real-browser performance measurements after the service is enabled |

Compare engagement by campaign against the applications you actually sent. Record replies, screens, interviews, offers and dates manually. Counts of clicks alone cannot establish an interview or show that the site caused a hiring decision.

## Build and release

The existing Vercel project uses the Astro preset and Node 24. In a clean checkout:

```sh
npm ci
npm run lint
npm run check
npm test
npm run preview
```

The test command runs the production build first. `npm run build` also produces the deployable `dist/` directory independently. The static site and direct email/phone links require no application secrets. Serve `dist/` over HTTP for local testing.

When Eric authorizes publication, use the existing Vercel project. Verify Web Analytics and Speed Insights in its dashboard and confirm that a test visit arrives after release. Vercel documents custom events for Pro and Enterprise plans. Project configuration and billing changes remain separate owner decisions. Page views can still show visits to the role, case and résumé routes on a plan without custom events. [Web Analytics setup](https://vercel.com/docs/analytics/quickstart) · [Custom event availability](https://vercel.com/docs/analytics/custom-events) · [Speed Insights setup](https://vercel.com/docs/speed-insights/quickstart)

Check `sitemap-index.xml`, `robots.txt`, the homepage social image, and a legacy résumé URL after a domain or hosting change. Keep compatibility paths out of the sitemap. Verification findings and evidence to collect are in [the implementation report](PORTFOLIO_REVIEW.md).
