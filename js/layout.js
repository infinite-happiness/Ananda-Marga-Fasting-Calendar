let layout = {};
let site = {};
site.title = "Ananda Marga Upavasa Fasting Calendar";
site.url = "https://infinite-happiness.github.io/Ananda-Marga-Fasting-Calendar";
site.githubUrl =
  "https://github.com/infinite-happiness/Ananda-Marga-Fasting-Calendar";
site.downloadUrl =
  "https://github.com/infinite-happiness/Ananda-Marga-Fasting-Calendar/archive/refs/heads/main.zip";
site.imageUrl =
  site.url + "/media/Moon-Paths-Ekadashii-Amavasya-Purnima.min.png";
site.tags = "Ananda Marga, Fasting, Calendar, Yoga, Tantra";
site.urlEncodedTitle = encodeURIComponent(site.title);
site.urlEncodedUrl = encodeURIComponent(site.url);
site.urlEncodedImage = encodeURIComponent(site.imageUrl);
site.urlEncodedTags = encodeURIComponent(site.tags);
// This project's entry in sites.json
site.id = "ananda-marga-fasting-calendar";
site.sitesUrl = "https://infinite-happiness.github.io/assets/nav/sites.json";
// Copy of sites.json written by run.py, used when the live file can't be loaded
site.sitesFallbackSrc = "data/sites.fallback.js";
const urlParams = new URLSearchParams(window.location.search);

layout.head = function () {
  if (document.title == "") document.title = site.title;
  else document.title += " - " + site.title;
  //console.log(document.title);
  return `
  <link href="css/beer.min.css" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
  `;
  // script src won't work here, see below
};

// Share targets listed in the Share dropdown of the navbar
layout.share_links = function () {
  const { urlEncodedTitle: title, urlEncodedUrl: url } = site;
  const links = [
    ["WhatsApp", `https://api.whatsapp.com/send?text=${title}%20${url}`],
    ["Telegram", `https://telegram.me/share/url?text=${title}&url=${url}`],
    ["Messenger", `fb-messenger://share/?app_id=1468699796783355&link=${url}`],
    ["FaceBook", `https://www.facebook.com/share.php?u=${url}`],
    ["X (Twitter)", `https://twitter.com/intent/tweet?text=${title}+${url}`],
    ["LinkedIn", `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`],
    ["Email", `mailto:?subject=${title}&body=${url}`],
    ["Reddit", `http://www.reddit.com/submit/?url=${url}&title=${title}`],
    ["Pinterest", `https://www.pinterest.com/pin/create/button/?url=${url}&media=${site.urlEncodedImage}&description=${title}`],
    ["Blogger", `https://www.blogger.com/blog-this.g?u=${url}&n=${title}`],
    ["Tumblr", `https://www.tumblr.com/widgets/share/tool?canonicalUrl=${url}&title=${title}&tags=${site.urlEncodedTags}&caption=${title}`],
  ];
  return links
    .map(([name, href]) => `<a href="${href}" target="_blank" rel="nofollow noopener">${name}</a>`)
    .join("");
};

// Copies the site URL and briefly confirms it in the clicked menu item
function copySiteLink(event) {
  // Keeps the click from reaching the menu, which would close it before the confirmation shows
  event.stopPropagation();
  const item = event.currentTarget;
  navigator.clipboard
    .writeText(site.url)
    .then(() => {
      item.textContent = "Copied!";
      setTimeout(() => {
        item.textContent = "Copy link";
      }, 2000);
    })
    .catch((e) => console.log("copySiteLink error:", e));
}

layout.header = function () {
  return `
<nav id="navbar_main" class="yellow2" :class="isInIframe()?'padding':'top'">
  <a href="index.html">
    <i><img src="media/android-chrome-192x192.png"></i>
    <div>Calendar</div>
  </a>
  <div class="nav-dropdown" tabindex="0">
    <i>share</i>
    <div>Share</div>
    <menu class="no-wrap yellow2" onclick="document.activeElement.blur()">
      <a class="row yellow10" href="${site.githubUrl}" target="_blank" rel="nofollow noopener">
        <i>star</i>
        <div>Star on GitHub</div>
      </a>
      <hr>
      <a onclick="copySiteLink(event)">Copy link</a>
      <a href="share.html#embed">Embed</a>
      <a href="share.html#download">Download</a>
      <hr>
      ${layout.share_links()}
    </menu>
  </div>
  <div class="nav-dropdown" tabindex="0">
    <i>school</i>
    <div>Learn</div>
    <menu class="no-wrap left yellow2" onclick="document.activeElement.blur()">
      <a class="row" href="fasting.html">
        <i>no_meals</i>
        <div>Fasting System</div>
      </a>
      <a class="row" href="science.html">
        <i>routine</i>
        <div>Astronomical Science of Fasting Days</div>
      </a>
    </menu>
  </div>
  <div class="nav-dropdown" tabindex="0">
    <i id="news_icon">newspaper</i>
    <div>News</div>
    <menu id="news_menu" class="no-wrap left yellow2" onclick="document.activeElement.blur()">
      <hr>
      <a class="row" href="news.html">
        <i>list</i>
        <div>All news</div>
      </a>
    </menu>
  </div>
</nav>
`;
};

layout.bottom_content = function () {
  return (
    `
  <p>
    Created 2024 by Rámanuja - Robin Manoli - Sweden<br>
    AMSFC Website: <a class="yellow10-text" href="` +
    site.url +
    `">` +
    site.url +
    `</a><br>
    <a class="yellow10-text" href="share.html" target="_blank" rel="nofollow noopener">Share / Embed / Download</a><br>
    <a class="yellow10-text" href="fasting.html" target="_blank" rel="nofollow noopener">Fasting System</a><br>
    <a class="yellow10-text" href="science.html" target="_blank" rel="nofollow noopener">Astronomical Science of Fasting Days</a><br>
    <a class="yellow10-text" href="code.html" target="_blank" rel="nofollow noopener">Code Guide</a><br>
    <a class="yellow10-text" href="` +
    site.githubUrl +
    `" target="_blank" rel="nofollow noopener">GitHub</a><br>
    <a class="yellow10-text" href="https://github.com/glowinthedark/Ananda-Marga-Fasting-Calendar-Android" target="_blank" rel="nofollow noopener">GitHub Android</a><br>
    <a class="yellow10-text" href="` +
    site.url +
    `/sitemap.xml" target="_blank">Sitemap</a><br>
    You can run AMSFC locally from your computer without an internet connection, by downloading it. Then unzip it, and open index.html with your browser.
    <a class="button yellow10-text yellow10-border border responsive margin" href="` +
    site.downloadUrl +
    `" rel="nofollow noopener">Download AMSFC to Your Computer</a><br>
  </p>
  <div id="also_see"></div>
`
  );
};

// "Also See" card listing every other published site in sites.json
layout.also_see = function (sites) {
  const items = sites
    .filter((entry) => entry.published && entry.id !== site.id)
    .map((entry) => {
      const features = (entry.features || [])
        .map((feature) => `<li>${escapeHtml(feature)}</li>`)
        .join("");
      return `
      <li>
        <a class="yellow10-text" href="${escapeHtml(entry.url)}" target="_blank">${escapeHtml(entry.title)}</a><br>
        ${escapeHtml(entry.description)}
        ${features && `<ul style="padding-left: 1.5rem;">${features}</ul>`}
      </li>`;
    })
    .join("");

  return `
  <article class="yellow2 border yellow10-border">
    <h3>Also See</h3>
    <ul style="padding-left: 1.5rem;">${items}
    </ul>
    <p>
      <em>Dhruvásmrti</em>
    </p>
  </article>
`;
};

function escapeHtml(text) {
  const element = document.createElement("div");
  element.textContent = text;
  return element.innerHTML.replace(/"/g, "&quot;");
}

// A script tag, unlike fetch, can also load the copy when the page is opened from disk
function loadSitesFallback() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = site.sitesFallbackSrc;
    script.onload = () => resolve(window.sitesFallback);
    script.onerror = () => reject(new Error("Could not load " + script.src));
    document.head.appendChild(script);
  });
}

function loadSites() {
  return fetch(site.sitesUrl)
    .then((response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .catch(loadSitesFallback);
}

// Number of entries listed in the News menu, which are also the ones that light up the News icon
const NEWS_MENU_LIMIT = 15;

// Date and text identify an entry, so data/news.js needs no ids
function newsKey({ date, text }) {
  return `${date}|${text}`;
}

// Read news is stored apart from the "calendar" settings, so it is always remembered
function getReadNews() {
  try {
    return JSON.parse(localStorage.getItem("readNews")) || [];
  } catch (e) {
    return [];
  }
}

function markNewsRead(key) {
  const read = getReadNews();
  if (read.includes(key)) return;
  try {
    localStorage.setItem("readNews", JSON.stringify([...read, key]));
  } catch (e) {
    console.log("markNewsRead error:", e);
  }
  updateNewsDots();
}

// The "unread" class draws the orange dot, see css/style.css
function updateNewsDots() {
  const read = getReadNews();
  document.querySelectorAll("[data-news-key]").forEach((entry) => {
    entry.classList.toggle("unread", !read.includes(entry.dataset.newsKey));
  });
  const hasUnread = (window.news || [])
    .slice(0, NEWS_MENU_LIMIT)
    .some((entry) => !read.includes(newsKey(entry)));
  document.getElementById("news_icon").classList.toggle("unread", hasUnread);
}

// Lists the latest entries of data/news.js above "All news" in the News menu
layout.news_menu_items = function (news) {
  return news
    .slice(0, NEWS_MENU_LIMIT)
    .map(
      ({ date, text, link }) =>
        `<a class="news-item" data-news-key="${escapeHtml(newsKey({ date, text }))}" href="${escapeHtml(link || "news.html")}">
        <small class="yellow10-text">${escapeHtml(date)}</small>
        <span>${escapeHtml(text)}</span>
      </a>`,
    )
    .join("");
};

// One card per entry on the news page
layout.news_cards = function (news) {
  return news
    .map(({ date, text, link }) => {
      const content = link
        ? `<a class="yellow10-text" href="${escapeHtml(link)}">${escapeHtml(text)}</a>`
        : escapeHtml(text);
      return `
  <article class="yellow2 border yellow10-border" data-news-key="${escapeHtml(newsKey({ date, text }))}">
    <time class="small" datetime="${escapeHtml(date)}">${escapeHtml(date)}</time>
    <p>${content}</p>
  </article>`;
    })
    .join("");
};

function showNews() {
  const news = window.news || [];
  document
    .getElementById("news_menu")
    .insertAdjacentHTML("afterbegin", layout.news_menu_items(news));
  const list = document.getElementById("news_list");
  if (list) list.innerHTML = layout.news_cards(news);
  updateNewsDots();
  // One listener covers both the menu entries and the news cards
  document.addEventListener("click", (event) => {
    const entry = event.target.closest("[data-news-key]");
    if (entry) markNewsRead(entry.dataset.newsKey);
  });
}

// The browser's own jump to #anchor happens while the page is still hidden, so it is repeated
function scrollToHash() {
  const id = window.location.hash.slice(1);
  const target = id && document.getElementById(id);
  if (target) target.scrollIntoView();
}

//scripts here
document.body.style.visibility = "hidden";
// obfuscate script tag to make js files load: https://stackoverflow.com/a/17542683
document.write('<script defer src="js/alpine3.min.js"><\/script>');
document.write('<script src="data/news.js"><\/script>');
if (urlParams.has("d") || urlParams.has("debug")) {
  document.write('<script src="js/eruda.js"><\/script>');
}

function isInIframe() {
  //console.log("isInIframe", window.self !== window.top);
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}

// Dark mode is stored apart from the "calendar" settings, so it is always remembered
function isDarkMode() {
  try {
    return localStorage.getItem("darkMode") === "true";
  } catch (e) {
    return false;
  }
}

function setDarkMode(enabled) {
  document.body.classList.toggle("dark", enabled);
  try {
    localStorage.setItem("darkMode", enabled);
  } catch (e) {
    console.log("setDarkMode error:", e);
  }
  // Lets every dark mode control re-read the saved value, so it is dispatched after saving
  window.dispatchEvent(new CustomEvent("darkmodechange"));
}

document.body.classList.add("yellow1");
document.body.classList.toggle("dark", isDarkMode());
document.addEventListener(
  "DOMContentLoaded",
  function () {
    document.getElementById("header").innerHTML =
      layout.head() + layout.header();
    document.getElementById("bottom_content").innerHTML =
      layout.bottom_content();
    document.body.style.visibility = "visible";
    requestAnimationFrame(scrollToHash);

    showNews();

    loadSites()
      .then((data) => {
        document.getElementById("also_see").innerHTML = layout.also_see(
          data.sites,
        );
        // The "Also See" card only gets its height here
        if (window.location.hash === "#also_see") scrollToHash();
      })
      .catch((e) => console.log("loadSites error:", e));

    if (urlParams.has("d") || urlParams.has("debug")) {
      eruda.init();
    }
  },
  false,
);
