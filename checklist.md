# Personal Website Checklist

## Shell (shared by every page)

- [x] Layout: Activity Bar, sidebar, main area (flexbox)
- [x] Explorer panel with file tree
- [x] Collapsible projects/ folder
- [x] Activity Bar icons: Explorer, Themes, Contact (with labels + tooltips)
- [x] showPanel: open, switch, and collapse panels
- [x] Page loads with sidebar collapsed
- [ ] Style theme buttons (.theme-button: reset + display: block)
- [ ] Contact panel: style the list (class="file-tree"), fix the label name
- [ ] Highlight the current page in the file tree
- [ ] Move <script> into <head> with defer (only one copy)

## Planning

- [ ] Sketch main content for each page
- [ ] Sketch the phone layout
- [ ] Decide: rename homepage.html → index.html (for GitHub Pages)

## Pages

- [ ] Copy the finished shell to every page (../ paths in projects/)
- [ ] Home: hero (name, tagline, intro), skills, featured projects
- [ ] About: story + resume (education, experience, skills), PDF download
- [ ] Projects overview: project cards
- [ ] Project page template: summary, screenshot, approach, tech, links
- [ ] Contact: info shown as JSON, with clickable links

## Themes

- [ ] Define CSS variables for colors
- [ ] Four themes: light navy, dark blue, light lavender, dark charcoal
- [ ] Theme buttons switch the theme
- [ ] Remember the chosen theme (localStorage)
- [ ] Prevent the flash of the wrong theme on load

## Phone layout

- [ ] Test with the device toolbar in Inspect
- [ ] Sidebar works well on small screens (media query if needed)

## Finishing

- [ ] Write real content (replace placeholder text)
- [ ] Check readability (contrast) in every theme
- [ ] Validate HTML (validator.w3.org)
- [ ] Click every link on every page
- [ ] Put the site on GitHub (public repo) and publish with GitHub Pages

## CS50 Homepage requirements (check this year's spec)

- [ ] At least four pages
- [ ] Varied HTML tags
- [ ] At least one Bootstrap component
- [ ] Custom CSS with several kinds of selectors
- [ ] At least one JavaScript feature (done: panels and folder)
