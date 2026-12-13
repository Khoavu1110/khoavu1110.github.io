# Khoa Vu — Personal Website

A personal portfolio site styled after a code editor (VS Code). Pages look like
files in an editor: an activity bar on the left, an Explorer sidebar with a file
tree, and the page content shown in an editor tab.

Built with plain HTML, CSS and JavaScript (no build step) as the CS50x
**Homepage** problem set.

## Features

- **Editor-style layout:** activity bar, collapsible sidebar and an editor area with a tab bar, laid out with flexbox.
- **Explorer panel:** a file tree that links to every page, with a `projects/` folder you can collapse.
- **Themes panel:** buttons for four themes (Light navy, Light lavender, Dark blue, Dark charcoal). Switching themes isn't wired up yet.
- **Sidebar toggling:** clicking an activity-bar icon opens its panel. Clicking the icon of the panel that's already open collapses the sidebar. The sidebar starts collapsed.
- **Bootstrap 5** and **Bootstrap Icons** load from the jsDelivr CDN.

## Project structure

```
personalWebsite/
├── homepage.html        # Home: intro, project table, contact link
├── about.html           # About / resume
├── contact.html         # Contact info
├── projects/
│   ├── project-one.html # Project write-up (placeholder)
│   └── project-two.html # Project write-up (placeholder)
├── style.css            # Shared styles for every page
├── script.js            # Sidebar panels and folder collapse
└── checklist.md         # To-do list and CS50 requirements
```

Every page repeats the same "shell" markup (activity bar + sidebar + main), so
`script.js` and `style.css` work on all of them.

## Running locally

There's nothing to install. Do one of these:

- Open `homepage.html` directly in a browser, or
- Start a local server from the project folder and visit <http://localhost:8000/homepage.html>:

  ```sh
  python3 -m http.server 8000
  ```

  (In the CS50 codespace, `http-server` does the same job.)

## How the JavaScript works

`script.js` loads with `defer`, so the DOM is ready by the time it runs.

- **Folder collapse:** clicking `#projects-folder` toggles the `.collapsed` class on `#project-list` and switches the arrow between `▾` and `▸`.
- **`showPanel(panel)`:** if that panel is already open, it hides the sidebar (`.sidebar-hidden`). If not, it hides every `.panel`, shows the chosen one and opens the sidebar.

To add a new activity-bar panel:

1. Add a `<button class="collapse-button" id="...-toggle">` to `.activity-bar`.
2. Add a `<div class="panel panel-hidden" id="panel-...">` inside `.sidebar`.
3. In `script.js`, attach a click listener to the button that calls `showPanel(...)` with the new panel.

## Status

This is a work in progress. [checklist.md](checklist.md) has the full roadmap.
Still to do:

- Switching themes with CSS variables, saving the choice in `localStorage`
- Content for the project pages and the About page
- A layout for phones
- Possibly renaming `homepage.html` to `index.html` and publishing with GitHub Pages

### Known issues

- `about.html` has a **Contacts** activity-bar button and panel, but `script.js` doesn't attach a click handler to it yet, so it does nothing.
- `projects/project-one.html` and `projects/project-two.html` are empty. Once they get the shell, their links to the CSS, JS and other pages need a `../` prefix.

## Credits

- [Bootstrap](https://getbootstrap.com/) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- Visual design inspired by Visual Studio Code
