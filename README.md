# Library App

A simple book library manager built with vanilla HTML, CSS, and JavaScript — project from [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library) JavaScript course.


## Description

A web app to manage your personal book library. You can add books, track which ones you've read, and remove them from your list — all without a backend or database.

### Features

- Add new books via a modal form (title, author, pages, read status)
- Display all books as cards in a responsive grid
- Toggle read/unread status per book using a prototype method
- Delete books from the library
- Each book has a unique ID generated with `crypto.randomUUID()`

## Files

| File | Purpose |
|---|---|
| `index.html` | App structure, modal dialog, and form |
| `style.css` | Visual styling (cards, modal, form, buttons) |
| `script.js` | Book constructor, library logic, and DOM manipulation |

## How to use

1. Clone or download this repository.
2. Open `index.html` in any browser.
3. Click **"New Libro"** to open the form and add a book.
4. Click **"Cambiar estado"** on any card to toggle its read status.
5. Click **"Eliminar"** to remove a book from the library.

> Note: Data is not persisted — the library resets on page reload.

## What I learned

This project introduced object-oriented thinking in JavaScript before diving into ES6 classes. Key concepts practiced:

- **Constructor functions** to create book objects with shared structure
- **Prototypes** — adding `toggleRead()` as a shared method via `Book.prototype`
- **DOM manipulation** — dynamically creating and removing card elements
- **Data attributes** (`dataset.id`) to link DOM elements back to their data objects
- **Modal dialogs** using the native `<dialog>` HTML element with `.showModal()` and `.close()`
- **Form handling** with `event.preventDefault()` to avoid page reloads
- **Separation of concerns** — keeping data (the array) separate from the display logic

## Technologies

- HTML5 (`<dialog>` element)
- CSS3 (Grid, Flexbox, transitions)
- JavaScript (Vanilla, constructor functions, prototypes)

## Author

**Jesus David** — built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum.
