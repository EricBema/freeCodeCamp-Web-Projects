# Note Taking App

A lightweight, single-page note-taking app built with vanilla JavaScript, HTML, and CSS.

## Features
* **Inline Editing:** Uses HTML `contenteditable="true"` to edit text directly on the page.
* **Auto-Save Detection:** Triggers a save state on `blur` when content changes.
* **Dynamic Feedback:** Clears status messages automatically on `focus`.
* **Accessibility:** Uses `aria-live="polite"` for screen reader notifications.

## Project Structure
* `index.html` - App markup and ARIA live region
* `styles.css` - Editor styles and line-break preservation
* `script.js` - Focus/blur event handlers and save logic

## Usage
Open `index.html` in any web browser.