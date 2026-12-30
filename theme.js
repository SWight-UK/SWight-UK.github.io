(() => {
  const themes = [
    { id: "lime", name: "Lime", color: "#101412" },
    { id: "amber", name: "Amber terminal", color: "#14100a" },
    { id: "ocean", name: "Ocean", color: "#0a141c" },
    { id: "nord", name: "Nord", color: "#2e3440" },
    { id: "light", name: "Light", color: "#f6f7f3" },
    { id: "contrast", name: "High contrast", color: "#000000" }
  ];
  const storageKey = "sw-theme";
  const root = document.documentElement;

  const indexOfTheme = (id) => Math.max(0, themes.findIndex((theme) => theme.id === id));

  const readTheme = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  };

  const applyTheme = (index) => {
    const theme = themes[index];
    root.dataset.theme = theme.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.color);
    return theme;
  };

  // Runs from <head>, before the body paints, to avoid a flash of the default theme.
  let current = indexOfTheme(readTheme());
  applyTheme(current);
  root.classList.add("js");

  const setUpThemeSlider = (nav) => {
    const control = document.createElement("div");
    control.className = "theme-control";
    control.innerHTML = `
      <label for="theme-slider">Theme</label>
      <input id="theme-slider" type="range" min="0" max="${themes.length - 1}" step="1">
      <output for="theme-slider"></output>`;
    nav.append(control);

    const slider = control.querySelector("input");
    const output = control.querySelector("output");
    const show = (index) => {
      const theme = applyTheme(index);
      slider.value = index;
      slider.setAttribute("aria-valuetext", theme.name);
      output.textContent = theme.name;
    };

    show(current);
    slider.addEventListener("input", () => {
      current = Number(slider.value);
      show(current);
      try {
        localStorage.setItem(storageKey, themes[current].id);
      } catch {
        // Storage can be blocked; the theme still applies to this page.
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === storageKey) {
        current = indexOfTheme(event.newValue);
        show(current);
      }
    });

    // Pages restored by the Back button keep their old theme without this.
    window.addEventListener("pageshow", () => {
      current = indexOfTheme(readTheme() ?? themes[current].id);
      show(current);
    });
  };

  const setUpMenu = (header, nav) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-toggle";
    button.textContent = "Menu";
    nav.id = "main-nav";
    button.setAttribute("aria-controls", nav.id);
    button.setAttribute("aria-expanded", "false");
    header.insertBefore(button, nav);

    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      button.setAttribute("aria-expanded", String(open));
    };

    button.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        button.focus();
      }
    });
  };

  const setUpFilters = () => {
    const bar = document.querySelector(".filters");
    if (!bar) return;
    bar.hidden = false;
    bar.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      const { filter } = button.dataset;
      bar.querySelectorAll("button").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      document.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = filter !== "all" && !card.dataset.tags.split(" ").includes(filter);
      });
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".site-header");
    const nav = header.querySelector("nav");
    setUpMenu(header, nav);
    setUpThemeSlider(nav);
    setUpFilters();
  });
})();
