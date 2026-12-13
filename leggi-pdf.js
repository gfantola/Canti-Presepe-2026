(() => {
  const script = new URLSearchParams(location.search).get("doc") === "copione";
  const config = script
    ? { folder: "copione", count: 8, label: "Copione del Presepe", from: "copione.html?v=46", file: "Copione_Presepe_Vivente_2026.pdf?v=46" }
    : { folder: "canti", count: 6, label: "Libretto dei canti", from: "./?v=46", file: "Canti_Presepe_2026_da_stampare.pdf?v=43" };
  const closer = document.getElementById("close");
  closer.href = config.from;
  document.getElementById("download").href = config.file;
  document.getElementById("title").textContent = config.label;
  document.title = config.label + " · Presepe Vivente";

  function close(event) {
    // Following the normal link also works for direct visits or with an empty referrer.
    if (!document.referrer || history.length <= 1) return;
    const source = new URL(document.referrer);
    const expected = new URL(config.from, location.href);
    const alternate = !script && source.pathname === expected.pathname + "index.html";
    if (source.origin !== expected.origin || (source.pathname !== expected.pathname && !alternate)) return;
    event.preventDefault();
    history.back();
  }
  closer.addEventListener("click", close);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !event.defaultPrevented) closer.click();
  });

  const holder = document.getElementById("pages");
  for (let page = 1; page <= config.count; page++) {
    const figure = document.createElement("figure");
    const picture = document.createElement("img");
    const caption = document.createElement("figcaption");
    const pageLabel = "Pagina " + page + " di " + config.count;
    picture.alt = config.label + ", " + pageLabel.toLowerCase();
    picture.width = 1158;
    picture.height = 1637;
    picture.loading = page === 1 ? "eager" : "lazy";
    picture.decoding = "async";
    picture.addEventListener("error", () => {
      picture.hidden = true;
      caption.textContent = pageLabel + " · Anteprima non disponibile. Usa Scarica PDF.";
    });
    picture.src = "pdf-pagine/" + config.folder + "/" + String(page).padStart(2, "0") + ".webp?v=46";
    caption.textContent = pageLabel;
    figure.append(picture, caption);
    holder.append(figure);
  }
})();
