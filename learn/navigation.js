(() => {
  "use strict";
  const burger = document.querySelector(".nav-burger");
  const links = document.getElementById("primary-navigation");
  function setOpen(open) {
    links.classList.toggle("nav-open", open);
    links.classList.toggle("open", open);
    burger.classList.toggle("is-active", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", event => { if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setOpen(false); burger.focus(); } });
  document.addEventListener("click", event => { if (!links.contains(event.target) && !burger.contains(event.target)) setOpen(false); });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setOpen(false)));
  window.matchMedia("(min-width: 951px)").addEventListener("change", event => { if (event.matches) setOpen(false); });
  document.querySelectorAll("[data-year]").forEach(node => { node.textContent = new Date().getFullYear(); });
})();
