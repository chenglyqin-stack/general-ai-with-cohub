# coHub · រៀន AI

Student website for coHub's beginner AI course. It has three parts: slides (ស្លាយ), practice (លំហាត់) and a library of AI words (ពាក្យ AI). All student text is in Khmer.

It is a plain static site: no build step and no server. Open `public/index.html` to view it.

Everything in `public/` goes online; files outside it do not. `wrangler.jsonc` tells Cloudflare Workers to serve that folder.

## Where things are

| Path | What it holds |
| --- | --- |
| `public/content/lessons.js` | The list of lessons |
| `public/content/lesson-1/slides.js` | Lesson 1 slides |
| `public/content/lesson-1/practice.js` | Lesson 1 exercises and quiz |
| `public/content/lesson-1/worksheet.pdf` | Printable worksheet |
| `public/content/library.js` | AI words, one line each |
| `public/assets/` | Look and behaviour, shared by all lessons |

## Add a lesson

1. Add a line to `public/content/lessons.js`.
2. Copy `public/content/lesson-1/` to `public/content/lesson-2/` and change `COHUB.lesson(1)` to `COHUB.lesson(2)` in both files.
3. Load the two new files in `public/index.html`, next to lesson 1. A lesson menu appears once there are two.

## Keep in mind

- This is a paid course. The site itself has no login: unless the host puts one in front, anyone with its address can read it. Never add the teacher's script or slide notes.
- Answers are saved only in the student's own browser.
- Fonts: Kantumruy Pro and Outfit, SIL Open Font License (`public/assets/fonts/OFL.txt`).
