# coHub · រៀន AI

Student website for coHub's beginner AI course. It has three parts: slides (ស្លាយ), practice (លំហាត់) and a library of AI words (ពាក្យ AI). All student text is in Khmer.

It is a plain static site: no build step and no server. Open `index.html`, or upload the folder to any static host.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/lessons.js` | The list of lessons |
| `content/lesson-1/slides.js` | Lesson 1 slides |
| `content/lesson-1/practice.js` | Lesson 1 exercises and quiz |
| `content/lesson-1/worksheet.pdf` | Printable worksheet |
| `content/library.js` | AI words, one line each |
| `assets/` | Look and behaviour, shared by all lessons |

## Add a lesson

1. Add a line to `content/lessons.js`.
2. Copy `content/lesson-1/` to `content/lesson-2/` and change `COHUB.lesson(1)` to `COHUB.lesson(2)` in both files.
3. Load the two new files in `index.html`, next to lesson 1. A lesson menu appears once there are two.

## Keep in mind

- This is a paid course. The site has no login, so anyone with its address can read it. Never add the teacher's script or slide notes.
- Answers are saved only in the student's own browser.
- Fonts: Kantumruy Pro and Outfit, SIL Open Font License (`assets/fonts/OFL.txt`).
