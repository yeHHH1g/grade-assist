# Grade Assist v2 — Architecture Plan

## 1. File Structure

```
grade-assist-v2/
├── index.html      # Landing page (marketing, pricing, testimonials, FAQ)
├── app.html        # Grading tool (main application)
├── app.js          # Core application logic (modular, ~1200+ lines)
└── README.md       # Documentation, setup, usage
```

## 2. Module Organization (app.js)

Use an IIFE-based module pattern with a single `GradeAssist` namespace. Each concern is a separate module object within the IIFE closure. No global state pollution.

### Module Map:

```
GradeAssist (IIFE namespace)
├── Config          — Constants, rubric templates, demo examples, grade scales
├── State           — Encapsulated state management with pub/sub events
├── Storage         — localStorage wrapper with error handling & quota detection
├── API             — OpenAI API client with retry, rate limit handling, abort
├── Parser          — AI response parser with fallback strategies
├── Sanitizer       — XSS prevention utilities (text escaping, safe DOM creation)
├── UI              — DOM manipulation, rendering, theming
│   ├── Theme       — Dark/light mode via CSS custom properties
│   ├── Toast       — Non-blocking notification system (replaces alert())
│   ├── Modal       — Settings modal management
│   ├── Results     — Grading results rendering (safe DOM, no innerHTML)
│   └── Loading     — Loading states, skeletons, button states
├── History         — History CRUD, search, filtering, rendering
├── Stats           — Statistics computation and display
├── Export          — Data export (JSON download)
├── Clipboard       — Copy to clipboard with fallback
├── Validation      — Input validation (student work, rubric, API key)
└── App             — Main controller, event binding, initialization
```

### Dependency Flow:
```
App → [UI, History, Stats, API, Validation, Clipboard, Export]
API → [Config, State, Parser, Sanitizer]
History → [State, Storage, UI.Results, Sanitizer]
UI.Theme → [State, Storage]
UI.Results → [Sanitizer]
Stats → [State, History]
```

## 3. State Management Pattern

### Design: Centralized state store with event-driven updates

```
State module:
  - Private state object (closure-protected, not on window)
  - get(key) — returns immutable copy
  - set(key, value) — updates state, persists to Storage, emits change event
  - subscribe(key, callback) — listen for state changes
  - unsubscribe(key, callback) — remove listener
  
State keys:
  - apiKey: string (persisted)
  - model: string (persisted, default 'gpt-4o')
  - history: array (persisted, max 100 entries)
  - darkMode: boolean (persisted, default false)
  - currentGrading: object|null (session only)
  - isGrading: boolean (session only)
  - error: string|null (session only)
```

### Persistence Strategy:
- Use Storage module (not raw localStorage) for all persistence
- Storage.get/set with JSON parse/stringify + try/catch
- Handle quota exceeded (catch QuotaExceededError, show toast)
- Handle corrupted data (validate JSON structure, fallback to defaults)
- Namespace all keys with 'gradeassist_' prefix

## 4. API Layer Design

### OpenAI Client:
```
API module:
  - gradeAssignment(studentWork, rubric, gradeScale, tone) → Promise<ParsedResult>
  - setApiKey(key) → void
  - setModel(model) → void
  - abort() → void (cancel in-flight request via AbortController)
  
Internal:
  - _buildSystemPrompt() → string
  - _buildUserPrompt(studentWork, rubric, gradeScale, tone) → string
  - _callAPI(messages) → Promise<string> (raw response text)
  - _handleError(error) → AppError (normalize API errors)
```

### Error Handling:
- 401 → "Invalid API key. Please check your key and try again."
- 429 → "Rate limit exceeded. Please wait a moment and try again." + auto-retry with backoff
- 500/503 → "OpenAI service is temporarily unavailable. Please try again."
- Network → "Network error. Please check your connection."
- Timeout → "Request timed out. Try with a shorter submission or faster model."
- AbortController for cancellation

### Request Configuration:
- Model: user-selected (gpt-4o, gpt-4o-mini, gpt-4-turbo)
- Temperature: 0.7
- max_tokens: 2000
- Timeout: 60 seconds via AbortController + setTimeout
- System prompt: structured teacher feedback persona
- User prompt: formatted with STUDENT WORK, GRADING RUBRIC, GRADING INSTRUCTIONS sections

## 5. UI Component Structure

### app.html Layout (Semantic HTML):
```html
<body>
  <header> — Navigation bar
    <nav> — Logo, dark mode toggle, settings button, history button
  </header>
  
  <main> — Grid layout (lg:grid-cols-3)
    <section class="lg:col-span-2"> — Main content
      <article> — Student Work input card
        <header> — Title + demo selector
        <textarea> — Student work input
      </article>
      
      <article> — Grading Criteria card
        <header> — Title + rubric template selector
        <textarea> — Rubric text input
      </article>
      
      <article> — Grading Options card
        <select> — Grade scale
        <select> — Feedback tone
      </article>
      
      <button> — Grade It (primary CTA)
      
      <article id="results" hidden> — Results card
        <header> — Title + copy button
        <div> — Results content (rendered via DOM API)
      </article>
    </section>
    
    <aside class="lg:col-span-1"> — Sidebar
      <section> — API Key input
      <section> — Stats display
      <section> — Pro Tips
    </aside>
  </main>
  
  <aside id="history-sidebar" aria-hidden="true"> — Slide-in history panel
    <header> — Title + close button
    <input> — Search
    <div> — History list
    <div> — Empty state
  </aside>
  
  <dialog id="settings-modal"> — Settings (use <dialog> element)
    <form method="dialog"> — Model selector, clear history, export
  </dialog>
  
  <div id="toast-container" aria-live="polite"> — Toast notifications
</aside>
```

### index.html Sections:
```
- Navigation (sticky)
- Hero (headline, subtext, CTAs, stats bar)
- Problem section
- Features (how it works 3-step + feature grid)
- Social proof (testimonials)
- Pricing (Free/Monthly $9/Lifetime $49)
- FAQ (expandable/collapsible)
- Final CTA
- Footer
```

## 6. Error Handling Strategy

### Error Hierarchy:
```
AppError (base)
├── ValidationError — invalid input (shown as inline field errors)
├── APIError — OpenAI API failures (shown as toast notifications)
├── StorageError — localStorage issues (shown as toast, graceful fallback)
└── ParseError — AI response parsing failure (show raw response with warning)
```

### Error Display:
- **Validation errors**: Inline below the field, red text, field highlighted
- **API errors**: Toast notification (top-right), auto-dismiss after 8s
- **Critical errors**: Persistent toast with manual dismiss
- **NEVER use alert()** — all errors via toast or inline messages

### Error Recovery:
- API failure: Show error, keep form state, allow retry
- Parse failure: Show raw AI response with "Could not parse structured feedback" warning
- Storage full: Show warning, still display results (just don't save to history)
- Corrupted history: Reset to empty array, show warning

## 7. Accessibility Plan

### ARIA Implementation:
- All interactive elements have descriptive `aria-label` attributes
- History sidebar: `aria-hidden`, toggled on open/close
- Settings modal: Use `<dialog>` element (native accessibility)
- Results section: `aria-live="polite"` for dynamic content updates
- Loading state: `aria-busy="true"` on grading button
- Toast notifications: Container with `aria-live="polite"` + `role="status"`

### Keyboard Navigation:
- Tab order follows visual layout (no tabindex hacks)
- Escape closes modals and sidebars
- Enter/Space activates buttons
- History items navigable with arrow keys
- Focus trap inside open modal/sidebar
- Focus restored to trigger element on close

### Focus Management:
- After grading: focus moves to results section
- After modal open: focus moves to first interactive element in modal
- After modal close: focus returns to the button that opened it
- After history item load: focus moves to student work textarea
- Skip-to-content link at top of page

### Screen Reader:
- Semantic HTML elements (header, main, aside, nav, article, section)
- Descriptive button text (not just icons)
- Image/SVG icons have `aria-hidden="true"`, text alternatives provided
- Grade result announced via aria-live region
- Form fields have associated `<label>` elements

### Color Contrast:
- All text meets WCAG AA (4.5:1 for normal, 3:1 for large)
- Don't rely on color alone for information
- Dark mode maintains contrast ratios

## 8. XSS Prevention Strategy

### Core Principle: NEVER use innerHTML with untrusted content

### Sanitizer Module:
- `escapeHtml(str)` — escape &, <, >, ", ' to HTML entities
- `createTextNode(str)` — safe DOM text node creation
- `createSafeElement(tag, attributes, textContent)` — factory for safe elements
- `renderList(items, containerEl)` — render array as safe DOM list

### Rendering Rules:
1. AI response text → always escape before rendering
2. Use `document.createElement()` + `textContent` (not innerHTML)
3. Rubric breakdown → rendered as pre-formatted text in a `<pre>` or with `white-space: pre-line`
4. Strengths/improvements → rendered as `<li>` elements with `textContent`
5. Comments → rendered as `<p>` elements with `textContent`
6. History items → rendered via DOM API, no inline onclick handlers
7. Only use innerHTML for static, trusted HTML (component templates defined in code)

### Event Delegation:
- History list: single event listener on container, use `data-*` attributes
- No inline `onclick` in dynamically generated HTML
- Use `addEventListener` for all event binding

## 9. Theming with CSS Custom Properties

### CSS Variables (in :root and .dark class):
```css
:root {
  --color-bg: #f9fafb;
  --color-surface: #ffffff;
  --color-text-primary: #111827;
  --color-text-secondary: #4b5563;
  --color-text-muted: #9ca3af;
  --color-border: #e5e7eb;
  --color-primary: #14b8a6;
  --color-primary-hover: #0d9488;
  --color-primary-light: #ccfbf1;
  --color-primary-dark: #0f766e;
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  --input-bg: #ffffff;
  --input-border: #d1d5db;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.07);
}

.dark {
  --color-bg: #1a202c;
  --color-surface: #2d3748;
  --color-text-primary: #e2e8f0;
  --color-text-secondary: #cbd5e0;
  --color-text-muted: #718096;
  --color-border: #4a5568;
  --input-bg: #2d3748;
  --input-border: #4a5568;
  /* Primary colors stay the same in dark mode */
}
```

### Tailwind Integration:
- Use Tailwind's `@apply` in `<style>` blocks for component-level styles
- Override Tailwind's default colors with CSS custom properties where theming matters
- Dark mode toggle changes `.dark` class on `<html>` element
- Transitions on color changes: `transition-colors duration-200`

## 10. Demo Mode Architecture

### Demo Data:
- 3 pre-built examples stored in Config module
- Each example: { studentWork, rubric, gradeScale, tone, feedback }
- Feedback includes: grade, breakdown, strengths[], improvements[], comments
- Demo feedback is HIGH QUALITY — serves as product showcase

### Demo Flow:
1. User selects demo from dropdown
2. Form fields auto-populated
3. "Grade It" click → 1.5s simulated delay (show loading state)
4. Pre-built feedback displayed (no API call)
5. Saved to history like real gradings

### Detection:
- State tracks `isDemo: boolean`
- Demo grading skips API key check
- History entries tagged with `isDemo: true`

## 11. History Module Design

### Data Model:
```
HistoryEntry {
  id: number (Date.now()),
  timestamp: string (ISO 8601),
  preview: string (first 200 chars of student work),
  studentWork: string (full text),
  rubric: string,
  result: GradingResult,
  gradeScale: string,
  tone: string,
  grade: string,
  isDemo: boolean
}
```

### Operations:
- add(entry) — prepend, enforce 100 max, persist
- remove(id) — delete by id, persist
- clear() — confirm, reset to [], persist
- search(query) — filter by preview text or grade
- getById(id) — lookup single entry
- getAll() — return full array
- export() — JSON blob download with metadata

### Rendering:
- Use event delegation (single listener on container)
- Items rendered via DOM API (createElement + textContent)
- Each item has data-id attribute for identification
- Load button restores full state to form + displays results
- Delete button with confirmation (inline, not alert)

## 12. Testing Approach

### Manual Testing Checklist:
1. Demo mode: all 3 examples load correctly, produce expected feedback
2. API mode: valid key grades successfully, results display correctly
3. Error states: invalid key rejected, empty inputs show validation
4. History: save, search, load, delete, clear all work
5. Export: JSON file downloads with correct data
6. Dark mode: toggle works, all text readable, state persists across reload
7. Copy to clipboard: copies formatted text correctly
8. Responsive: works on mobile viewport (stacked layout)
9. Keyboard: all features accessible via keyboard only
10. Screen reader: all content announced correctly

### Automated Verification:
- `node -c app.js` — syntax check
- HTML validation (doctype, closed tags, valid attributes)
- Check all ARIA roles and labels present
- Verify no innerHTML usage with dynamic content
- Verify all event listeners use addEventListener (no inline handlers)

## 13. Performance Considerations

- Tailwind CSS CDN loads async (non-blocking)
- Google Fonts with `display=swap` (FOIT prevention)
- localStorage reads on init only (not on every render)
- History rendering: batch DOM updates, not item-by-item
- Debounce history search input (300ms)
- AbortController for canceling in-flight API requests
- No memory leaks: clean up event listeners on component destroy

## 14. Implementation Order

1. **HTML structure** (app.html) — semantic layout, ARIA attributes
2. **CSS theming** — custom properties in `<style>`, dark mode variables
3. **Config module** — rubric templates, demo examples, constants
4. **State module** — state management with pub/sub
5. **Storage module** — localStorage wrapper
6. **Sanitizer module** — XSS prevention utilities
7. **Validation module** — input validation
8. **UI modules** — Toast, Theme, Loading, Modal
9. **API module** — OpenAI client
10. **Parser module** — response parsing
11. **Results rendering** — safe DOM-based display
12. **History module** — CRUD, search, rendering
13. **Stats module** — computation, display
14. **Clipboard module** — copy functionality
15. **Export module** — JSON download
16. **App controller** — initialization, event binding, orchestration
17. **Landing page** (index.html) — marketing content
18. **README.md** — documentation
