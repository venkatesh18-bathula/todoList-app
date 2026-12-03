# To-Do List App

A simple to-do list built with plain HTML, CSS and JavaScript. Add tasks, tick
them off, and delete them. Your list is saved in the browser's `localStorage`,
so it is still there when you reload the page.

## Features

- Add a task with the **Add** button or by pressing **Enter** (empty tasks are rejected).
- Mark a task as done or not done with its checkbox (done tasks are struck through).
- Delete a task with the **×** button.
- Tasks are saved automatically in `localStorage` and restored on reload.
- Lists saved by the previous version of the app are migrated automatically.
- Task text is always rendered as plain text, so typing HTML cannot inject code.
- Keyboard and screen-reader friendly: real checkboxes and buttons, labelled
  input, `aria-live` messages, visible focus outlines.
- Responsive layout for small and large screens.

## Tech used

- HTML5
- CSS3 (custom properties, flexbox, custom-styled checkboxes)
- JavaScript (ES2020+, no libraries)
- Web Storage API (`localStorage`)

## Project structure

```
todoList-app/
├── index.html   # Page markup
├── index.css    # Styles
└── index.js     # Task logic and persistence
```

## How to run

Open `index.html` in a modern browser, or serve the folder locally:

```bash
npx serve .
```

## Known limitations

- Tasks are stored only in this browser on this device; there is no sync or account.
- Clearing the browser's site data deletes all tasks.
- Tasks cannot be edited or reordered after they are added.

## Next steps

- Edit a task's text in place.
- Filters (all / active / completed) and a "clear completed" button.
- Drag-and-drop reordering.
