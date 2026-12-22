# Real Madrid Squad Cards & Position Filter

A lightweight, interactive JavaScript DOM manipulation project built as part of the freeCodeCamp JavaScript Certification curriculum. This project dynamically loads team metadata and displays squad player cards with real-time position filtering.

---

## ⚽ Features

- **Dynamic Data Rendering:** Renders top-level team info (team name, season year, head coach) dynamically from a JavaScript object model.
- **Player Card Component:** Converts structured player objects into styled HTML cards displaying player names, captain designations, and playing positions.
- **Position Filtering:** Filters player cards instantly based on squad position (`Forward`, `Midfielder`, `Defender`, `Goalkeeper`, or `All Players`) using array methods (`.filter()` and `.map()`).
- **Clean Fallback Logic:** Handles full-squad resetting and conditional formatting (such as adding `(Captain)` indicators) seamlessly.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic structural layout and dropdown UI controls.
- **CSS3:** Card styling and grid layout.
- **JavaScript (ES6+):** 
  - Objects and Arrays
  - Array Higher-Order Functions (`.map()`, `.filter()`, `.join()`)
  - DOM Selection & Manipulation (`getElementById`, `.innerHTML`)
  - Event Listeners (`change` event handling)
  - Template Literals and Ternary Expressions

---

## 📁 File Structure

```text
├── index.html        # Main HTML layout containing header & filter dropdown
├── styles.css        # Layout styling and card presentation
└── script.js         # Team data object, card renderer, and DOM event logic