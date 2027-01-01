// The download buttons of the story, features and comparison pages: the newest version's file. Without an answer they open the way to install on the home page.
(() => {
  const root = document.documentElement, repo = root.dataset.repo, place = root.dataset.backup;
  const newest = (url, version) => {
    document.querySelectorAll("[data-apk]").forEach((a) => { a.href = url; });
    document.querySelectorAll("[data-version]").forEach((t) => { t.textContent = (t.dataset.version || "Download version") + " " + version; });
  };
  fetch("https://api.github.com/repos/" + repo + "/releases/latest").then((r) => r.ok ? r.json() : null).then((latest) => {
    newest(latest.assets.find((f) => f.name.endsWith(".apk")).browser_download_url, latest.tag_name.replace(/^v/, ""));
  }).catch(() => place && fetch(place + "/latest.json").then((r) => r.json()).then((l) => newest(place + "/" + l.file, "0.1." + l.code))).catch(() => {});
})();
