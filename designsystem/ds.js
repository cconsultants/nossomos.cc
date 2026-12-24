const root = document.documentElement;

document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
    const current = root.dataset.theme || (systemDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("ds-theme", next);
    } catch {}
  });
});

document.querySelectorAll("[data-nav-toggle]").forEach((button) => {
  const nav = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    nav.hidden = open;
  });
});

document.querySelectorAll('[role="tablist"]').forEach((list) => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    tabs.forEach((other) => {
      const selected = other === tab;
      other.setAttribute("aria-selected", String(selected));
      other.tabIndex = selected ? 0 : -1;
      document.getElementById(other.getAttribute("aria-controls")).toggleAttribute("data-inactive", !selected);
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
});

document.querySelectorAll("pre[data-copy]").forEach((pre) => {
  const wrap = document.createElement("div");
  wrap.className = "copy-wrap";
  pre.replaceWith(wrap);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-btn";
  button.textContent = "Copy";
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(pre.textContent);
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = "Copy"), 1500);
  });
  wrap.append(pre, button);
});

document.querySelectorAll("[data-shot]").forEach((trigger) => {
  const viewer = document.getElementById(trigger.dataset.shot);
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    const source = trigger.querySelector("img");
    const target = viewer.querySelector("img");
    target.src = trigger.getAttribute("href") || source.src;
    target.alt = source.alt;
    viewer.showModal();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
});

document.querySelectorAll("[data-copy-value]").forEach((button) => {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(button.dataset.copyValue);
    button.textContent = button.dataset.copied || "Copied";
    setTimeout(() => (button.textContent = label), 1500);
  });
});

document.querySelectorAll("[data-drawer]").forEach((opener) => {
  const drawer = document.getElementById(opener.dataset.drawer);
  const close = () => {
    drawer.close();
    opener.focus();
  };
  opener.addEventListener("click", () => drawer.show());
  drawer.querySelector("[data-drawer-close]").addEventListener("click", close);
  drawer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
});
