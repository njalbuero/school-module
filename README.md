# Functions and Importance of Education in the Society

An online self-learning module for **Understanding Culture, Society and Politics**
(Quarter 2), built as a lightweight, mobile-first React application.

## Status

| Stage | Scope | State |
| --- | --- | --- |
| 1 | Foundation: design system, layout, navigation, Start Here page | **Done** |
| 2 | Pre-assessment; lesson readings and activities | **Lessons done; lesson quizzes next** |
| 3 | Summative task, rubric, revision flow, wrap-up, survey | **Reflection and wrap-up done; summative rubric and revision flow pending** |
| 4 | Optimisation, testing, documentation | In progress |

## Run it

Requires **Node 20 or newer** for the Vite tooling.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Build

```bash
npm run build     # type-check, then bundle into dist/
npm run preview   # serve the production build locally
```

The finished app is static. Deploy the `dist/` folder to any static host
(GitHub Pages, Netlify, Vercel, or a school web server). There is no backend,
database, environment file, or API.

## Stack

Vite 6, React 18, TypeScript, react-router-dom 6, and plain CSS. No UI library,
no fonts, no external images, no analytics, and no server.

## Structure

```
src/
  content/          Module metadata, lessons, assessment, reflection, portfolio data
  context/          Progress state, persisted in localStorage
  hooks/            localStorage, page titles
  components/       Layout, section navigation, assessment, content, reusable UI
  pages/            Home, About, Module, PreAssessment, Lesson1–3, WrapUp, NotFound,
                    portfolio/
  styles/           tokens.css, base.css, layout.css, components.css, lesson.css,
                    portfolio.css
public/
  author-andrea-tenorio.jpg
  portfolio/        Portfolio images
  pdf/              FA 1–7 worksheets (add PDFs here)
reqs/               Source documents
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — module introduction, questions to ponder, and start |
| `/about` | About — overview, outcomes, learning sequence, author, project |
| `/module` | Module — all sections with progress status |
| `/pre-assessment` | Interactive 10-item pre-assessment with feedback |
| `/lesson/1` … `/lesson/3` | Lesson readings and activities |
| `/wrap-up` | Reflection, self-assessment, and module feedback |
| `/portfolio` | Instructional design portfolio |
| `/portfolio/guide` | Teacher’s Implementation Guide for the module |

Only Home, About and Module are in the header navigation. Module sections live
on the Module page, and every section can be opened at any time.

## Instructional Design Portfolio

`/portfolio` is a separate editorial portfolio with its own header, footer, and
black/white/grayscale visual system. It documents the seven required sections:
About the Author, About This Project, the seven ADDIERR phases, worksheets and
artifacts, pilot evidence, redesign documentation, and professional reflection.

The portfolio is linked from the module footer and is not part of the learner
path. It is code-split so the module does not download the portfolio styles,
fonts, or content.

### Worksheet PDFs

The portfolio displays each worksheet as an embedded PDF with an “Open in new
tab” link. The files are served from `public/pdf/` with these names:

```
public/pdf/fa1.pdf
public/pdf/fa2.pdf
public/pdf/fa3.pdf
public/pdf/fa4.pdf
public/pdf/fa5.pdf
public/pdf/fa6.pdf
public/pdf/fa7.pdf
```

The browser's built-in PDF viewer handles the display. No PDF parsing or
third-party viewer is required.

## Lessons

The lesson content is split across the existing three-lesson structure:

- **Lesson 1: Foundations** — the full reading on education, the Philippine
  educational system, historical development, types of education, functions,
  and education as a human right. It opens with a question to ponder on the
  importance of education in the learner's life and future.
- **Lesson 2: Application** — reserved for application activities.
- **Lesson 3: Evaluation** — the asynchronous discussion board for analysing a
  current social issue.

Lesson 1 includes learning objectives, an in-page contents list, and reading
content divided into aligned section cards with separated subsections. Lesson
pages are code-split so reading content downloads only when opened.

## Progress and access

The student path is linear:

**Pre-assessment → Lesson 1 → Lesson 2 → Lesson 3 → Wrap-Up**

- The pre-assessment completes when the learner finishes it.
- Lessons 1–3 have a **Mark Lesson Complete** control at the end.
- Every section is available at any time; there are no locks or prerequisites.
- Completed sections remain available so learners can go back and review.
- Progress and completion state are saved in the browser, so revisiting an
  earlier section does not reset progress.

## Progress and privacy

Module progress, scores, and drafts are stored in `localStorage` on the
student’s device. Nothing else is transmitted to a server.

A **Clear saved progress** control in the footer wipes the saved module state
and drafts on that device.

The reflection section and the module feedback section embed Google Forms.
Submissions go directly to Google and are subject to Google’s privacy policy;
they are not stored in `localStorage`, and the forms require an internet
connection.

Lesson 3 embeds a Padlet discussion board. Posts go directly to Padlet and are
subject to Padlet’s privacy policy; they are not stored in `localStorage`, and
the board requires an internet connection.

## Author

The About page uses the author’s supplied portrait at
`public/author-andrea-tenorio.jpg`, displayed in a square headshot frame, and the
biography she provided for the module.

## Accessibility

- WCAG 2.2 AA target; body text 17px, 1.65 line-height, 68ch measure
- Contrast: body 15.2:1, secondary text 6.5:1, links/buttons 6.7:1
- Skip link, per-page titles, focus moves to the page heading on navigation
- 44px minimum touch targets, visible 3px focus rings
- Forms use labels, fieldsets, text + icon feedback, and focusable error messages
- Lesson reading chunks stack cleanly on small screens
- Motion and transitions respect `prefers-reduced-motion`

## Size

Current production build: approximately **80.4 KB gzip initial JS** and
**4.6 KB gzip CSS**, with lesson content in small on-demand chunks (Lesson 1 is
about 3.8 KB gzip; Lessons 2 and 3 are under 1 KB each).
