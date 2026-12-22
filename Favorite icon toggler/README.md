# 🤍 Favorite Icon Toggler

An interactive web component built as part of the **freeCodeCamp JavaScript Developer Certification**. This lab demonstrates DOM manipulation, event listener handling, and dynamic class/content toggling in plain JavaScript.

---

## 🚀 Features

- **Interactive Toggling:** Click any heart icon to toggle between empty (`♡`) and filled (`❤`) states.
- **Dynamic CSS State:** Uses JavaScript to toggle the `.filled` class for instant visual feedback.
- **Accessible HTML Entities:** Renders heart symbols using native HTML entity codes (`&#9825;` and `&#10084;`).
- **Scalable Event Logic:** Iterates over node collections to support any number of list items.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic structure (`<ul>`, `<li>`, `<button>`).
- **CSS3:** Custom class styling for active states (`.filled`).
- **JavaScript (ES6+):** DOM Selection (`querySelectorAll`), Event Listeners (`addEventListener`), and Class Toggling (`classList.toggle`).

---

## 📁 Project Structure

```text
.
├── index.html   # Main HTML layout
├── styles.css   # Component styling and active state rules
└── script.js    # Interactive DOM manipulation logic