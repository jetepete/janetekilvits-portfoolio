// Pildile vajutades avaneb see suurelt. Teine vajutus näitab täissuuruses, Esc sulgeb.
const vaatur = document.getElementById("vaatur");
const pilt = vaatur.querySelector("img");
for (const link of document.querySelectorAll("a.suur")) {
  link.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    pilt.className = "";
    pilt.src = link.href;
    pilt.alt = link.querySelector("img").alt;
    vaatur.querySelector("p").textContent = link.parentElement.querySelector("figcaption")?.textContent || pilt.alt;
    vaatur.classList.toggle("tume", Boolean(link.closest(".varikatus")));
    vaatur.showModal();
  });
}
pilt.addEventListener("click", () => pilt.classList.toggle("sees"));
vaatur.querySelector("button").addEventListener("click", () => vaatur.close());
vaatur.addEventListener("close", () => pilt.removeAttribute("src"));
