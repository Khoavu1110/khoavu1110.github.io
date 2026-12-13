// Find the folder label and the list it controls
let folder = document.querySelector("#projects-folder");
let list = document.querySelector("#project-list");

// When the folder is clicked
folder.addEventListener("click", function () {
  list.classList.toggle("collapsed");
  // Swap the arrow to match
  if (list.classList.contains("collapsed")) {
    folder.textContent = "▸ projects/";
  } else {
    folder.textContent = "▾ projects/";
  }
});

let sidebar = document.querySelector(".sidebar");

let explorer_button = document.querySelector("#explorer-toggle");
let explorer_panel = document.querySelector("#panel-explorer");
explorer_button.addEventListener("click", function () {
  showPanel(explorer_panel);
});

let theme_button = document.querySelector("#theme-toggle");
let theme_panel = document.querySelector("#panel-theme");
theme_button.addEventListener("click", function () {
  showPanel(theme_panel);
});

let all_panels = document.querySelectorAll(".panel");

function showPanel(panel) {
  let sidebar_open = !sidebar.classList.contains("sidebar-hidden");
  let panel_showing = !panel.classList.contains("panel-hidden");

  if (sidebar_open && panel_showing) {
    sidebar.classList.add("sidebar-hidden");
  } else {
    for (let i = 0; i < all_panels.length; i++) {
      all_panels[i].classList.add("panel-hidden");
    }
    panel.classList.remove("panel-hidden");
    sidebar.classList.remove("sidebar-hidden");
  }
}
