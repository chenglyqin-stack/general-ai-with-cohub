# coHub · រៀន AI

Student website for coHub's beginner AI course. It has three parts: slides (ស្លាយ), step-by-step guides (ធ្វើតាម) and a library of AI words (ពាក្យ AI). All student text is in Khmer.

It is a plain static site with no server. Open `docs/index.html` to view it.

The site is served by GitHub Pages from the `docs/` folder of `main`. A push to `main` updates it. Run `node stamp.js` before each push, so returning students get the new files at once.

## Where things are

| Path | What it holds |
| --- | --- |
| `docs/content/lessons.js` | The list of lessons |
| `docs/content/lesson-N/slides.js` | Slides of lessons 1 to 11 |
| `docs/content/lesson-N/practice.js` | Exercises and quiz of each lesson. Kept, but not shown on the site |
| `docs/content/lesson-1/worksheet.pdf` | Printable worksheet |
| `docs/content/guides.js` | Step-by-step guides. The top of the file explains the format |
| `docs/content/library.js` | AI words, one line each |
| `docs/assets/` | Look and behaviour, shared by all lessons |

## Add a lesson

1. Add a line to `docs/content/lessons.js`.
2. Copy a lesson's `slides.js` to `docs/content/lesson-N/` and change the number in `COHUB.lesson(N)`.
3. Load the new files in `docs/index.html`, next to the others.

## Keep in mind

- Everything in this repository can be read by students. Put only student material here.
- Practice was taken off the site on 2026-12-28. To bring it back, revert the commit "Take practice off the site".
- Progress is saved only in the student's own browser.
- Fonts: Kantumruy Pro and Outfit, SIL Open Font License (`docs/assets/fonts/OFL.txt`).
