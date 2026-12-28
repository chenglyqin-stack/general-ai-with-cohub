# coHub · រៀន AI

Student website for coHub's beginner AI course. It has three parts: slides (ស្លាយ), practice (លំហាត់) and a library of AI words (ពាក្យ AI). All student text is in Khmer.

It is a plain static site with no server. Open `docs/index.html` to view it.

The site is served by GitHub Pages from the `docs/` folder of `main`. A push to `main` updates it. Run `node stamp.js` before each push, so returning students get the new files at once.

## Where things are

| Path | What it holds |
| --- | --- |
| `docs/content/lessons.js` | The list of lessons |
| `docs/content/lesson-1/slides.js` | Lesson 1 slides |
| `docs/content/lesson-1/practice.js` | Lesson 1 exercises and quiz |
| `docs/content/lesson-1/worksheet.pdf` | Printable worksheet |
| `docs/content/library.js` | AI words, one line each |
| `docs/assets/` | Look and behaviour, shared by all lessons |

## Add a lesson

1. Add a line to `docs/content/lessons.js`.
2. Copy `docs/content/lesson-1/` to `docs/content/lesson-2/` and change `COHUB.lesson(1)` to `COHUB.lesson(2)` in both files.
3. Load the two new files in `docs/index.html`, next to lesson 1. A lesson menu appears once there are two.

## Keep in mind

- Everything in this repository can be read by students. Put only student material here.
- Answers are saved only in the student's own browser.
- Fonts: Kantumruy Pro and Outfit, SIL Open Font License (`docs/assets/fonts/OFL.txt`).
