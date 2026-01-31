# Grade Assist v2

Grade Assist v2 is a lightweight, front-end grading assistant with rubric templates, demo data, history tracking, and optional OpenAI API integration.

## Files

- `index.html` — Marketing landing page
- `app.html` — Grading interface
- `app.js` — App logic (IIFE modules)

## Features

- Rubric templates + custom rubric
- Demo examples with pre-generated feedback
- OpenAI chat completions integration (BYO key)
- History with search, load/delete, JSON export
- Copy-to-clipboard formatted feedback
- Dark/light theme via CSS custom properties
- Stats: total graded, this week, time saved estimate
- XSS-safe rendering using `textContent` and escaping

## Usage

1. Open `index.html` for the landing page.
2. Open `app.html` to use the grading tool.
3. (Optional) Add your OpenAI API key in the sidebar to enable live grading.

## Notes

- History is stored locally in the browser and capped at 100 entries.
- Keyboard: `Esc` closes settings and history.
- Demo data works without an API key.
