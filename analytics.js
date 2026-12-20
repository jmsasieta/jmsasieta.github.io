if (location.hostname === "jmsasieta.github.io") {
  fetch("/data/site.json")
    .then((response) => response.ok ? response.json() : null)
    .then((site) => {
      const id = site?.analyticsWebsiteId;
      if (typeof id !== "string" || !id.trim()) return;
      const script = document.createElement("script");
      script.defer = true;
      script.src = "https://cloud.umami.is/script.js";
      script.dataset.websiteId = id.trim();
      document.head.append(script);
    })
    .catch(() => {});
}
