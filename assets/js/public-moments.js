(() => {
  const api = "https://moments-feed.yangzewen21.workers.dev";
  const list = document.getElementById("moment-list");
  const grid = list.querySelector(".activities-grid");
  const detail = document.getElementById("moment-detail");
  const status = document.getElementById("moment-status");
  const validId = /^[a-f0-9-]{36}$/;
  const photo = (id, index) => api + "/photo/" + id + "/" + index;
  const make = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };

  async function get(path) {
    const response = await fetch(api + "/api/entries" + path, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) throw new Error("Moments unavailable");
    return response.json();
  }

  function picture(url, alt) {
    const img = make("img");
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.alt = alt;
    img.src = url;
    return img;
  }

  function card(row) {
    const box = make("div");
    box.dataset.day = row.day;
    const link = make("a");
    link.href = "#moment-" + row.id;
    link.setAttribute("aria-label", row.title);
    const cover = row.n ? picture(photo(row.id, 0), "") : make("span", row.day);
    cover.className = "moment-cover";
    link.append(cover);
    const caption = make("p");
    const title = make("a");
    title.href = link.href;
    title.append(make("strong", row.title));
    caption.append(title);
    box.append(link, caption);
    return box;
  }

  async function loadList() {
    try {
      const rows = await get("");
      const cards = rows.filter((row) => validId.test(row.id)).map(card);
      // Keep old permalinks and the existing order within each day.
      const all = cards.concat(Array.from(grid.children));
      all.sort((a, b) => b.dataset.day.localeCompare(a.dataset.day));
      grid.replaceChildren(...all);
    } catch {
      status.textContent = "暂时无法加载最新动态，以下为原有记录。";
      status.hidden = false;
    }
  }

  async function route() {
    const id = location.hash.slice("#moment-".length);
    const show = location.hash.startsWith("#moment-") && validId.test(id);
    list.hidden = show;
    detail.hidden = !show;
    if (!show) return;
    const back = make("a", "← Moments");
    back.href = "#";
    const toolbar = make("div");
    toolbar.className = "moments-toolbar";
    toolbar.append(back);
    const content = make("article", "正在加载…");
    detail.replaceChildren(toolbar, content);
    window.scrollTo(0, 0);
    try {
      const row = await get("/" + id);
      const edit = make("a", "站主登录编辑");
      edit.href = "https://moments-admin.yangzewen21.workers.dev/?edit=" + id;
      edit.className = "moment-publish";
      edit.rel = "noreferrer";
      toolbar.append(edit);
      const date = make("time", row.day + " · 星期" + "日一二三四五六"[new Date(row.day + "T12:00:00").getDay()]);
      date.dateTime = row.day;
      const photos = make("div");
      photos.className = "moment-photos";
      for (let i = 0; i < row.n; i++) {
        const link = make("a");
        link.href = photo(id, i);
        link.rel = "noreferrer";
        link.append(picture(link.href, row.title + " · " + (i + 1)));
        photos.append(link);
      }
      content.replaceChildren(make("h1", row.title), date, make("p", row.body), photos);
    } catch {
      content.textContent = "这条动态已删除或暂时无法读取。";
    }
  }

  window.addEventListener("hashchange", route);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) location.reload();
  });
  loadList();
  route();
})();
